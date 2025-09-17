# backend/db.py
import mysql.connector
import os

def get_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",        # your MySQL username
        password="your_password",  # your MySQL password
        database="notesdb"
    )
