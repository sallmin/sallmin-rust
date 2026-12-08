use app::models::{Contact, User};
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_are_redirected_from_the_admin_contacts_page(app: Application) {
    app.get("/admin/contacts")
        .await
        .assert_redirect_to("/login");
}

#[laravel::test]
async fn authenticated_users_can_view_contacts(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let contact = Contact::factory().create().await?;

    app.get("/admin/contacts")
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Admin/Contacts")
        .has("contacts.data.0")
        .equals("contacts.data.0.email", &contact.email)
        .equals("contacts.data.0.message", &contact.message);

    Ok(())
}
