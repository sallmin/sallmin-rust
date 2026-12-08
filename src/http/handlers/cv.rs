use laravel::http::File;

pub async fn show() -> File {
    File::new("public/Salmin_Rexha_Resume.pdf")
        .name("Salmin_Rexha_Resume.pdf")
        .with_headers([
            ("cache-control", "no-store, no-cache, must-revalidate"),
            ("pragma", "no-cache"),
        ])
}
