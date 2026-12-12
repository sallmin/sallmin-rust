use laravel::foundation::ApplicationBuilder;
use laravel::head::{Head, OgImage, OgType, TwitterCard};
use laravel::{Application, inertia, model};

use crate::http::middleware::HandleInertiaRequests;
use crate::models::User;
use crate::routes;

laravel::db::migrations!(fn migrations = "database/migrations");

pub fn configure() -> ApplicationBuilder {
    Application::configure()
        .with_migrations(migrations())
        .with_schema(laravel::db::schema!("database/schema"))
        .with_auth(|auth, _| {
            auth.session::<model::Users<User>>();
        })
        .with_head(|head, config| {
            head.defaults(
                Head::new()
                    .description(
                        "Building software for 12+ years. SaaS, AI agents, eCommerce, automation and everything in between. Family first, code second. Forever curious.",
                    )
                    .canonical()
                    .og_type(OgType::Website)
                    .og_site_name(&config.app.name)
                    .og_image(OgImage::new("/images/sallmin.jpg"))
                    .twitter_card(TwitterCard::SummaryLargeImage)
                    .twitter_image("/images/sallmin.jpg"),
            );
        })
        .with_routing(|routing, _| {
            routing
                .web(routes::web::routes)
                .api(routes::api::routes)
                .channels(routes::channels::routes)
                .health("/up");
        })
        .with_middleware(|middleware, _| {
            middleware.web(|web| {
                web.append(inertia::middleware(HandleInertiaRequests));
            });
        })
}

pub fn create() -> Application {
    configure().create()
}
