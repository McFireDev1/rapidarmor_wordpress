# PHP + Apache with mod_rewrite for WordPress
FROM php:8.1-apache
RUN a2enmod rewrite
# mysqli is included in the default php image
RUN docker-php-ext-install mysqli pdo pdo_mysql 2>/dev/null || true
