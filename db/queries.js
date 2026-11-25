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

exports.userGetById = async function userGetById(id) {
    const user = await prisma.user.findFirst({ where: { id }});

    return user;
};

exports.userGetByUsername = async function userGetByUsername(username) {
    const user = await prisma.user.findFirst({ where: { username }});

    return user;
}