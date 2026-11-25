const express = require('express');
const authRouter = require('./routes/authRoutes');
const userRouter = require('./routes/userRoutes');

const app = express();

/*-------------------------------------    Config        ----------------------*/

app.use(express.json());
app.use(express.urlencoded());

/*                                         Routes        ----------------------*/

app.use('/auth', authRouter);
app.use('/users', userRouter);

const port = process.env.PORT || 3000;
app.listen(port, (err) => {
    if (err) {
        console.log('Server connection failed!', err);
    } else {
        console.log(`Server listening on port ${port}`);
    };
});