"""Small MySQL helper built on PyMySQL."""
import pymysql
from pymysql.cursors import DictCursor


def get_connection(config):
    return pymysql.connect(
        host=config["DB_HOST"],
        port=config["DB_PORT"],
        user=config["DB_USER"],
        password=config["DB_PASSWORD"],
        database=config["DB_NAME"],
        charset="utf8mb4",
        cursorclass=DictCursor,
        autocommit=True,
        connect_timeout=5,
    )


def save_form(config, table, data):
    """Insert a contact message or a quote request. Table name is whitelisted."""
    if table not in ("contact_messages", "quote_requests"):
        raise ValueError("Unknown table")
    sql = (
        f"INSERT INTO {table} (name, email, subject, department, message) "
        "VALUES (%s, %s, %s, %s, %s)"
    )
    conn = get_connection(config)
    try:
        with conn.cursor() as cur:
            cur.execute(
                sql,
                (data["name"], data["email"], data["subject"],
                 data["department"], data["message"]),
            )
            return cur.lastrowid
    finally:
        conn.close()
