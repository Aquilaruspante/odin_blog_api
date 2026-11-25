const { Strategy, ExtractJwt } = require('passport-jwt');
const passport = require('passport');

options = {
    jwtFromrequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: process.env.JWT_SECRET
};

const jwtStrategy = new Strategy({
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: process.env.JWT_SECRET,
}, (payload, done) => {
    done(null, payload);
});

module.exports = jwtStrategy;