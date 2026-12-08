use laravel::testing::prelude::*;

#[laravel::test]
async fn the_cv_route_serves_the_resume_pdf(app: Application) {
    app.get("/cv")
        .await
        .assert_ok()
        .assert_header("content-type", "application/pdf")
        .assert_header("cache-control", "no-store, no-cache, must-revalidate");
}
