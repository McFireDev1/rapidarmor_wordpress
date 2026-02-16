# Rapid Armor WordPress

WordPress site for **Rapid Armor**, including the main site (theme: Lambda), plugins (Yoast SEO, Jetpack, Contact Form 7, WPBakery, Wordfence, etc.), and static sections under `public_html/` (Projects, Events, Services, etc.).

---

## Run locally

You can run the site locally with **Docker** (recommended) or with **PHP + MySQL** on your machine.

### Prerequisites

- **Option A – Docker (recommended)**  
  [Docker Desktop](https://www.docker.com/products/docker-desktop/) (or Docker Engine + Docker Compose). No need to install PHP or MySQL on your machine.

- **Option B – PHP + MySQL**  
  PHP 7.4+ (with `mysqli`, `pdo_mysql`, Apache/Nginx with mod_rewrite or PHP built-in server) and MySQL 5.7+ or MariaDB 10.3+.

---

## Quick start with Docker

1. **Clone the repo**
   ```bash
   git clone https://github.com/McFireDev1/rapidarmor_wordpress.git
   cd rapidarmor_wordpress
   ```

2. **Create your local config**
   - Go to the WordPress directory:
     ```bash
     cd public_html/newsite
     ```
   - Copy the sample config and edit it:
     ```bash
     cp wp-config-sample.php wp-config.php
     ```
   - Open `wp-config.php` and set the database block to:
     ```php
     define( 'DB_NAME', 'wordpress' );
     define( 'DB_USER', 'wordpress' );
     define( 'DB_PASSWORD', 'wordpress' );
     define( 'DB_HOST', 'db' );   // use 'db' for Docker (service name), 'localhost' for local MySQL
     define( 'DB_CHARSET', 'utf8mb4' );
     define( 'DB_COLLATE', '' );
     ```
   - (Optional) Generate [WordPress salts](https://api.wordpress.org/secret-key/1.1/salt/) and replace the `put your unique phrase here` values in `wp-config.php`.  
   - Go back to the project root:
     ```bash
     cd ../..
     ```

3. **Start the stack**
   ```bash
   docker compose up --build
   ```
   Wait until the `web` and `db` services are up (database may take a few seconds to be ready).

4. **Open the site**
   - In your browser: **http://localhost:8080**
   - If this is a **fresh install**: open **http://localhost:8080/wp-admin/install.php** and complete the WordPress setup.
   - If you have a **database dump** from the live site: import it into the `wordpress` database (see below), then update the site URL (see “Site URL after import”).

5. **Stop**
   ```bash
   docker compose down
   ```
   Data is kept in a Docker volume. To remove it too: `docker compose down -v`.

---

## Database: fresh install vs import

- **Fresh install**  
  Use **http://localhost:8080/wp-admin/install.php** and create an admin user. No dump needed.

- **Import existing content**  
  1. Export the database from the live site (e.g. phpMyAdmin → Export, or `mysqldump`).
  2. With Docker running, import into the `wordpress` database:
     ```bash
     docker compose exec db mysql -u wordpress -pwordpress wordpress < your-dump.sql
     ```
  3. In `wp-config.php`, set `$table_prefix` to match the dump (e.g. `wp8v_` for the original Rapid Armor site).
  4. Update the site URL (see below).

---

## Site URL after import

If you imported a dump, the site will still point to the old URL. Fix it for local use:

- **Option 1 – in `wp-config.php`** (before “That’s all, stop editing!”):
  ```php
  define( 'WP_HOME', 'http://localhost:8080' );
  define( 'WP_SITEURL', 'http://localhost:8080' );
  ```
- **Option 2 – in the database**  
  Update the `option_value` rows in the `wp_*_options` table (or your `$table_prefix` + `_options`) where `option_name` is `siteurl` and `home` to `http://localhost:8080`.

---

## Running without Docker (PHP + MySQL on your machine)

1. Create a database and user (e.g. `wordpress` / `wordpress`).
2. In `public_html/newsite/`, copy `wp-config-sample.php` to `wp-config.php` and set:
   - `DB_NAME`, `DB_USER`, `DB_PASSWORD` to your DB and user.
   - `DB_HOST` to `localhost` (or your MySQL host).
3. Point your web server’s document root to `public_html/newsite` (or `public_html` if you want to serve other sections from the same server).
   - **Apache:** set `DocumentRoot` to the path that contains `index.php` (e.g. `public_html/newsite`) and allow `.htaccess` (AllowOverride All).
   - **PHP built-in server** (minimal, for quick testing):
     ```bash
     cd public_html/newsite
     php -S localhost:8080
     ```
     Then open http://localhost:8080 (and http://localhost:8080/wp-admin/install.php for a fresh install). Permalinks may not work perfectly without mod_rewrite.

---

## Project layout

- **`public_html/newsite/`** – WordPress installation (core, themes, plugins, uploads).
- **`public_html/`** – Other site areas (e.g. Projects, Events, Contact) as static/legacy content.
- **`wp-config.php`** – Not in the repo; create it from `wp-config-sample.php` (see above).
- **`.gitignore`** – Excludes `wp-config.php`, logs, mail, DB dumps, and other non-website files.

---

## Troubleshooting

- **Docker: “Cannot connect to the Docker daemon”**  
  Start Docker Desktop (or your Docker daemon) and run `docker compose up` again.

- **“Error establishing a database connection”**  
  Check `DB_HOST` (`db` for Docker, `localhost` for local MySQL), and that the database and user exist and the password in `wp-config.php` matches.

- **White screen or 500**  
  Enable debug in `wp-config.php`: `define( 'WP_DEBUG', true );` and optionally `define( 'WP_DEBUG_LOG', true );`, then check `wp-content/debug.log`.

- **Docker: port 8080 or 3306 already in use**  
  Change the host port in `docker-compose.yml` (e.g. `"8081:80"` for the web service).

- **Permalinks return 404**  
  With Apache, ensure `mod_rewrite` is enabled and `.htaccess` is allowed. The Docker setup enables mod_rewrite in the image.
