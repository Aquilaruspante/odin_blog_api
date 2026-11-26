const { prisma } = require('./prisma');

/*-------------------------------------- User ------------------------------*/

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
};

/*------------------------------------- Post ---------------------------------*/

exports.postCreate = async function postCreate(title, body, userId) {
    const post = await prisma.post.create({ data: { title, body, userId }});

    return post;
};

exports.postGetById = async function postGetById(postId) {
    const post = await prisma.post.findFirst({ where: { id: postId }});

    return post;
};

exports.postUpdate = async function postUpdate(postId, newTitle, newBody) {
    const post = await prisma.post.findFirst({ where: { id: postId }});

    if (!post) throw new Error('Post not found');

    const newPost = await prisma.post.update({ 
        where: { 
            id: postId 
        },
        data: {
            title: newTitle ? newTitle : post.title,
            body: newBody ? newBody : post.body, 
        }
    });

    return newPost;
};

exports.postDeleteById = async function postDeleteById(postId) {
    const post = await prisma.post.delete({ where: { id: postId }});

    return post;
} ;

exports.postListGet = async function postListget() {
    const posts = await prisma.post.findMany();

    return posts;
};