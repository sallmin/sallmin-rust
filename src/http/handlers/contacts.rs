use laravel::inertia::Inertia;
use laravel::model::create;
use laravel::prelude::*;

use crate::models::Contact;

#[laravel::input(fills = Contact)]
#[validate(anyone)]
pub struct NewContact {
    #[transform(lowercase)]
    #[validate(required, email, max_length(255))]
    pub email: String,
    #[validate(required, max_length(255))]
    pub message: String,
}

pub async fn store(inertia: Inertia, Valid(input): Valid<NewContact>) -> laravel::Result<Redirect> {
    create!(Contact { ..input }).await?;

    inertia.flash("toast", "Thank you!");

    Ok(redirect!(crate::http::handlers::home::show))
}
