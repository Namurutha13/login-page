const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const db = require('./db');

const app = express();

app.use(cors());
app.use(bodyParser.json());

const ACCESS_SECRET = 'ACCESS_SECRET_KEY';
const REFRESH_SECRET = 'REFRESH_SECRET_KEY';

let refreshTokens = [];


// ==================== SIGNUP ====================

app.post('/signup', async (req, res) => {

    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(
        password,
        10
    );

    db.query(
        'INSERT INTO users(name,email,password) VALUES(?,?,?)',
        [name, email, hashedPassword],

        (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: 'User may already exist'
                });
            }

            res.json({
                message: 'Signup successful'
            });
        }
    );
});

// ==================== LOGIN ====================

app.post('/login', (req, res) => {

    console.log('LOGIN API HIT');

    const { email, password } = req.body;

    db.query(
        'SELECT * FROM users WHERE email = ?',
        [email],

        async (err, results) => {

            console.log('Database query completed');

            if (err) {

                console.log('Database Error:', err);

                return res.status(500).json({
                    message: 'Database error'
                });
            }

            console.log('Results:', results);

            if (results.length === 0) {

                console.log('User not found');

                return res.status(401).json({
                    message: 'User not found'
                });
            }

            const user = results[0];

            console.log('User found:', user.email);

            const validPassword = await bcrypt.compare(
                password,
                user.password
            );

            console.log('Password comparison completed');

            if (!validPassword) {

                console.log('Wrong password');

                return res.status(401).json({
                    message: 'Wrong password'
                });
            }

            const accessToken = jwt.sign(
                {
                    email: user.email
                },
                ACCESS_SECRET,
                {
                    expiresIn: '5m'
                }
            );

            const refreshToken = jwt.sign(
                {
                    email: user.email
                },
                REFRESH_SECRET,
                {
                    expiresIn: '10m'
                }
            );

            refreshTokens.push(refreshToken);

            console.log('Login successful');

            res.json({
                accessToken,
                refreshToken,
                message: 'Login successful'
            });
        }
    );
});


// ==================== REFRESH TOKEN ====================

app.post('/refresh-token', (req, res) => {

    const { refreshToken } = req.body;

    if (!refreshToken) {

        return res.sendStatus(401);
    }

    if (!refreshTokens.includes(refreshToken)) {

        return res.sendStatus(403);
    }

    jwt.verify(

        refreshToken,

        REFRESH_SECRET,

        (err, user) => {

            if (err) {

                return res.sendStatus(403);
            }

            const accessToken = jwt.sign(

                {
                    email: user.email
                },

                ACCESS_SECRET,

                {
                    expiresIn: '5m'
                }
            );

            res.json({
                accessToken
            });
        }
    );
});


// ==================== LOGOUT ====================

app.post('/logout', (req, res) => {

    const { refreshToken } = req.body;

    refreshTokens = refreshTokens.filter(

        token => token !== refreshToken
    );

    res.json({
        message: 'Logged out successfully'
    });
});


// ==================== DASHBOARD ====================

app.get(
    '/dashboard',
    verifyToken,

    (req, res) => {

        res.json({

            message:
                'Protected Dashboard'
        });
    }
);


// ==================== VERIFY TOKEN ====================

function verifyToken(
    req,
    res,
    next
) {

    const bearerHeader =
        req.headers['authorization'];

    if (!bearerHeader) {

        return res.sendStatus(403);
    }

    const token =
        bearerHeader.split(' ')[1];

    jwt.verify(

        token,

        ACCESS_SECRET,

        (err) => {

            if (err) {

                return res.sendStatus(403);
            }

            next();
        }
    );
}


// ==================== SERVER ====================

app.listen(3000, () => {

    console.log(
        'Server running on 3000'
    );
});