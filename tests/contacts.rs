use app::models::Contact;
use laravel::rate_limit::TooManyAttempts;
use laravel::testing::prelude::*;
use serde_json::json;

#[laravel::test]
async fn visitors_can_submit_a_contact_message(app: Application) -> laravel::Result<()> {
    app.post("/contacts")
        .form([
            ("email", "friend@example.com"),
            ("message", "Let's build something."),
        ])
        .await
        .assert_redirect_to("/");

    app.assert_database_has(
        "contacts",
        json!({
            "email": "friend@example.com",
            "message": "Let's build something.",
        }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn contact_messages_require_an_email_and_message(app: Application) -> laravel::Result<()> {
    app.post("/contacts")
        .form([("email", ""), ("message", "")])
        .await
        .assert_invalid(&["email", "message"]);

    assert_eq!(Contact::query().count().await?, 0);

    Ok(())
}

#[laravel::test]
async fn contact_submissions_are_rate_limited(app: Application) -> laravel::Result<()> {
    for index in 0..5 {
        app.post("/contacts")
            .form([
                ("email", format!("friend{index}@example.com")),
                ("message", "Let's build something.".to_string()),
            ])
            .await
            .assert_redirect_to("/");
    }

    app.post("/contacts")
        .form([
            ("email", "blocked@example.com"),
            ("message", "One too many."),
        ])
        .await
        .assert_status(429)
        .assert_error::<TooManyAttempts>();

    assert_eq!(Contact::query().count().await?, 5);

    Ok(())
}
