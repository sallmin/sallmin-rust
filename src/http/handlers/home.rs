use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};

pub async fn show() -> Page {
    head::merge(Head::new().exact_title("sallm.in"));

    inertia::render("Home", props! {})
}
