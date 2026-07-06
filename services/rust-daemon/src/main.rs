fn add_headers(base: &str, count: usize) -> String {
    format!("{base} x{count}")
}

fn main() {
    println!("{}", add_headers("rust-daemon", 1));
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn headers_format() {
        assert_eq!(add_headers("rust-daemon", 3), "rust-daemon x3");
    }
}
