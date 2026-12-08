use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

#[model]
pub struct Contact {
    pub id: u64,
    pub email: String,
    pub message: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[factory(Contact)]
pub struct ContactFactory;

impl ContactFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Contact> {
        create!(Contact {
            email: fake.unique().email(),
            message: fake.sentence(),
        })
    }
}
