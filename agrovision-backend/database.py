"""Database setup and models for AgroVision"""
import sqlite3
import os
from datetime import datetime
import json

DB_PATH = os.path.join(os.path.dirname(__file__), 'agrovision.db')

def get_db_connection():
    """Create and return a database connection"""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """Initialize database with required tables"""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Users table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # History table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            image_path TEXT,
            plant_name TEXT,
            disease_name TEXT,
            confidence REAL,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            additional_info_json TEXT,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    ''')
    
    # Recommendations table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS recommendations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            location TEXT,
            temperature REAL,
            humidity REAL,
            ph REAL,
            rainfall REAL,
            crop TEXT,
            disease TEXT,
            recommendation_json TEXT,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    ''')
    
    # Chat history table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS chat_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            message TEXT NOT NULL,
            response TEXT NOT NULL,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    ''')
    
    conn.commit()
    conn.close()
    print("Database initialized successfully!")

def create_user(name, email, password_hash):
    """Create a new user"""
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
            (name, email, password_hash)
        )
        conn.commit()
        user_id = cursor.lastrowid
        return user_id
    except sqlite3.IntegrityError:
        return None
    finally:
        conn.close()

def get_user_by_email(email):
    """Get user by email"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM users WHERE email = ?', (email,))
    user = cursor.fetchone()
    conn.close()
    return dict(user) if user else None

def get_user_by_id(user_id):
    """Get user by ID"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM users WHERE id = ?', (user_id,))
    user = cursor.fetchone()
    conn.close()
    return dict(user) if user else None

def save_scan_history(user_id, image_path, plant_name, disease_name, confidence, additional_info):
    """Save a scan to history"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        '''INSERT INTO history 
           (user_id, image_path, plant_name, disease_name, confidence, additional_info_json)
           VALUES (?, ?, ?, ?, ?, ?)''',
        (user_id, image_path, plant_name, disease_name, confidence, json.dumps(additional_info))
    )
    conn.commit()
    history_id = cursor.lastrowid
    conn.close()
    return history_id

def get_user_history(user_id, limit=50):
    """Get user's scan history"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        '''SELECT * FROM history 
           WHERE user_id = ? 
           ORDER BY timestamp DESC 
           LIMIT ?''',
        (user_id, limit)
    )
    history = cursor.fetchall()
    conn.close()
    return [dict(row) for row in history]

def save_recommendation(user_id, location, temperature, humidity, ph, rainfall, crop, disease, recommendation_json):
    """Save a recommendation"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        '''INSERT INTO recommendations 
           (user_id, location, temperature, humidity, ph, rainfall, crop, disease, recommendation_json)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)''',
        (user_id, location, temperature, humidity, ph, rainfall, crop, disease, json.dumps(recommendation_json))
    )
    conn.commit()
    rec_id = cursor.lastrowid
    conn.close()
    return rec_id

def get_user_recommendations(user_id, limit=50):
    """Get user's recommendations"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        '''SELECT * FROM recommendations 
           WHERE user_id = ? 
           ORDER BY timestamp DESC 
           LIMIT ?''',
        (user_id, limit)
    )
    recommendations = cursor.fetchall()
    conn.close()
    return [dict(row) for row in recommendations]

def save_chat_message(user_id, message, response):
    """Save a chat message and response"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        'INSERT INTO chat_history (user_id, message, response) VALUES (?, ?, ?)',
        (user_id, message, response)
    )
    conn.commit()
    chat_id = cursor.lastrowid
    conn.close()
    return chat_id

def get_user_chat_history(user_id, limit=50):
    """Get user's chat history"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        '''SELECT * FROM chat_history 
           WHERE user_id = ? 
           ORDER BY timestamp DESC 
           LIMIT ?''',
        (user_id, limit)
    )
    chats = cursor.fetchall()
    conn.close()
    return [dict(row) for row in chats]

def get_history_by_id(history_id, user_id):
    """Get a specific history entry by ID (with user verification)"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        'SELECT * FROM history WHERE id = ? AND user_id = ?',
        (history_id, user_id)
    )
    history = cursor.fetchone()
    conn.close()
    return dict(history) if history else None

def delete_history_by_id(history_id, user_id):
    """Delete a specific history entry (with user verification)"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        'DELETE FROM history WHERE id = ? AND user_id = ?',
        (history_id, user_id)
    )
    deleted = cursor.rowcount > 0
    conn.commit()
    conn.close()
    return deleted

if __name__ == '__main__':
    init_db()
