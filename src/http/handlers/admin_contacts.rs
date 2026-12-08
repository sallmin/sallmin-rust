use laravel::auth::Authenticated;
use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};

use crate::models::{Contact, User};

#[laravel::auth::page(home)]
pub async fn index(_user: Authenticated<User>) -> laravel::Result<Page> {
    head::merge(Head::new().title("Contacts"));

    let contacts = Contact::query()
        .order_by(Contact::created_at.desc())
        .order_by(Contact::id.desc())
        .paginate(20)
        .await?
        .with_query_string();

    Ok(inertia::render("Admin/Contacts", props! { contacts }))
}
