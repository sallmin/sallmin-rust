use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::http::middleware::{PreventRequestForgery, Throttle};
use laravel::prelude::*;

use crate::http::handlers::{admin_contacts, auth, contacts, cv, home};

pub fn routes(route: &mut Router) {
    route.get("/", home::show);
    route
        .post("/contacts", contacts::store)
        .middleware(Throttle::per_minute(5).bucket("contacts"));
    route.get("/cv", cv::show);

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", auth::show_login);
        route.post("/login", auth::login);
    });

    route.middleware(Authenticate).group(|route| {
        route.get("/admin/contacts", admin_contacts::index);
        route.post("/logout", auth::logout);
    });

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}
