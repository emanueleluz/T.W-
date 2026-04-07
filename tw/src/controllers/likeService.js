const repo=require('../src/validations/repositories/likeRepository');
exports.like=(userId,postId)=>repo.like(userId,postId);
exports.unlike=(userId,postId)=>repo.unlike(userId,postId);