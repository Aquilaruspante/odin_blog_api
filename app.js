const express = require('express');
const authRouter = require('./routes/authRoutes');
const userRouter = require('./routes/userRoutes');
const postRouter = require('./routes/postRoutes');
const jwtStrategy = require('./config/passport');
const passport = require('passport');
const cors = require('cors');

const app = express();

/*-------------------------------------    Config        ----------------------*/

app.use(express.json());
app.use(express.urlencoded());
app.use(cors(process.env.READER_CLIENT_ORIGIN));

passport.use(jwtStrategy);

/*------------------------------------    Routes        ----------------------*/

app.use('/auth', authRouter);
app.use('/users', userRouter);
app.use('/posts', postRouter);


app.use('/', (err, req, res, next) => {
    const { status=500 , message='Internal Server Error!' } = err;

    res.status(status).json({ status, message });
});

app.all('/{*splat}', (req, res) => {
    res.status(404).json({ message: 'Page not found'});
});

const port = process.env.PORT || 3000;
app.listen(port, (err) => {
    if (err) {
        console.log('Server connection failed!', err);
    } else {
        console.log(`Server listening on port ${port}`);
    };
});