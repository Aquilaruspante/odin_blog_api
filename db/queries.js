const { prisma } = require('./prisma');

exports.userCreate = async function userCreate(username, email, hashPW, role) {
    const user = await prisma.user.create({
        data: {
            username, 
            email,
            hashPW,
            role
        }
    });

    return user;
};