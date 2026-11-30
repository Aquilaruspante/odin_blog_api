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

exports.userDeleteById = async function userDeleteById(id) {
    const user = await prisma.user.delete({ where: { id }});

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

exports.postUpdate = async function postUpdate(postId, newTitle, newBody, newPublished) {
    const post = await prisma.post.findFirst({ where: { id: postId }});

    if (!post) throw new Error('Post not found');

    const newPost = await prisma.post.update({ 
        where: { 
            id: postId 
        },
        data: {
            title: newTitle ? newTitle : post.title,
            body: newBody ? newBody : post.body, 
            published: newPublished ? newPublished : post.published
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

/*-------------------------------------------- Comment ------------------------------------*/

exports.commentCreate = async function commentCreate(body, userId, postId) {
    const comment = await prisma.comment.create({ data: { body, userId, postId }});

    return comment;
};

exports.commentListGet = async function commentListget(postId) {
    const comments = await prisma.comment.findMany({ where: { postId }});

    return comments;
};

exports.commentGetById = async function commentGetById(postId, commentId) {
    const comment = await prisma.comment.findFirst({ where: { id: commentId, postId }});

    return comment;
};


exports.commentUpdate = async function commentUpdate(postId, commentId, newBody) {
    const comment = await prisma.comment.findFirst({ where: { id: commentId, postId }});

    if (!comment) throw new Error('Comment not found');

    const newComment = await prisma.comment.update({ 
        where: { 
            id: commentId,
            postId 
        },
        data: {
            body: newBody ? newBody : comment.body, 
        }
    });

    return newComment;
};


exports.commentDeleteById = async function commentDeleteById(postId, commentId) {
    const comment = await prisma.comment.delete({ where: { id: commentId, postId }});

    return comment;
} ;