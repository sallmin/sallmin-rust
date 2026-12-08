use laravel::db::{self, AnyConnection};

/// PHP Laravel stores cache/session expiry as unix ints; Laravel for Rust expects TIMESTAMP columns.
pub async fn migrate(db: &AnyConnection) -> laravel::Result<()> {
    convert_cache_expiration(db).await?;
    convert_cache_locks_expiration(db).await?;
    convert_sessions_last_activity(db).await?;

    Ok(())
}

async fn convert_cache_expiration(db: &AnyConnection) -> laravel::Result<()> {
    if !is_unix_int_column("cache", "expiration").await? {
        return Ok(());
    }

    db::table("cache").delete().await?;
    let _ = db
        .query("alter table `cache` drop index `cache_expiration_index`")
        .statement()
        .await;
    db.query("alter table `cache` modify `expiration` timestamp(6) not null")
        .statement()
        .await?;
    let _ = db
        .query("alter table `cache` add index `cache_expiration_index` (`expiration`)")
        .statement()
        .await;

    Ok(())
}

async fn convert_cache_locks_expiration(db: &AnyConnection) -> laravel::Result<()> {
    if !is_unix_int_column("cache_locks", "expiration").await? {
        return Ok(());
    }

    db::table("cache_locks").delete().await?;
    let _ = db
        .query("alter table `cache_locks` drop index `cache_locks_expiration_index`")
        .statement()
        .await;
    db.query("alter table `cache_locks` modify `expiration` timestamp(6) not null")
        .statement()
        .await?;
    let _ = db
        .query("alter table `cache_locks` add index `cache_locks_expiration_index` (`expiration`)")
        .statement()
        .await;

    Ok(())
}

async fn convert_sessions_last_activity(db: &AnyConnection) -> laravel::Result<()> {
    if !is_unix_int_column("sessions", "last_activity").await? {
        return Ok(());
    }

    db::table("sessions").delete().await?;
    let _ = db
        .query("alter table `sessions` drop index `sessions_last_activity_index`")
        .statement()
        .await;
    db.query("alter table `sessions` modify `last_activity` timestamp(6) not null")
        .statement()
        .await?;
    let _ = db
        .query("alter table `sessions` add index `sessions_last_activity_index` (`last_activity`)")
        .statement()
        .await;

    Ok(())
}

async fn is_unix_int_column(table: &str, column: &str) -> laravel::Result<bool> {
    let data_type = db::query!(
        "SELECT data_type FROM information_schema.columns WHERE table_schema = database() AND table_name = {table} AND column_name = {column}"
    )
    .scalar::<String>()
    .await?;

    Ok(matches!(
        data_type.as_deref().map(str::to_ascii_lowercase).as_deref(),
        Some("int" | "integer" | "bigint" | "mediumint" | "smallint" | "tinyint")
    ))
}
