
import {Post} from "../models/post.model.js";
import {Page} from "../models/page.model.js";
import {Category} from "../models/category.model.js";
import {Tag} from "../models/tag.model.js";
import {JobOpening} from "../models/jobOpening.model.js";
import {JobApplication} from "../models/jobApplication.model.js";
import {Subscriber} from "../models/subscriber.model.js";
import {Comment} from "../models/comment.model.js";

export const getDashboardOverviewService = async () => {
    const [
        totalPosts,
        publishedPosts,
        draftPosts,
        scheduledPosts,

        totalPages,
        publishedPages,
        draftPages,

        totalCategories,
        totalTags,

        totalSubscribers,
        activeSubscribers,
        unsubscribedSubscribers,

        totalComments,
        pendingComments,
        approvedComments,
        rejectedComments,
        spamComments,

        totalJobs,
        publishedJobs,
        draftJobs,
        closedJobs,

        totalApplications,
        newApplications,
        underReviewApplications,
        shortlistedApplications,
        selectedApplications,
        rejectedApplications,

        recentPosts,
        recentApplications,
        recentComments,
    ] = await Promise.all([
        Post.countDocuments(),
        Post.countDocuments({ status: "published" }),
        Post.countDocuments({ status: "draft" }),
        Post.countDocuments({ status: "scheduled" }),

        Page.countDocuments(),
        Page.countDocuments({ status: "published" }),
        Page.countDocuments({ status: "draft" }),

        Category.countDocuments(),
        Tag.countDocuments(),

        Subscriber.countDocuments(),
        Subscriber.countDocuments({ status: "active" }),
        Subscriber.countDocuments({ status: "unsubscribed" }),

        Comment.countDocuments(),
        Comment.countDocuments({ status: "pending" }),
        Comment.countDocuments({ status: "approved" }),
        Comment.countDocuments({ status: "rejected" }),
        Comment.countDocuments({ status: "spam" }),

        JobOpening.countDocuments(),
        JobOpening.countDocuments({ status: "published" }),
        JobOpening.countDocuments({ status: "draft" }),
        JobOpening.countDocuments({ status: "closed" }),

        JobApplication.countDocuments(),
        JobApplication.countDocuments({ status: "new" }),
        JobApplication.countDocuments({ status: "under-review" }),
        JobApplication.countDocuments({ status: "shortlisted" }),
        JobApplication.countDocuments({ status: "selected" }),
        JobApplication.countDocuments({ status: "rejected" }),

        Post.find()
            .select("title slug status createdAt")
            .sort({ createdAt: -1 })
            .limit(5)
            .lean(),

        JobApplication.find()
            .select("applicantName status createdAt jobId")
            .populate("jobId", "title")
            .sort({ createdAt: -1 })
            .limit(5)
            .lean(),

        Comment.find()
            .select("name content status postId createdAt")
            .populate("postId", "title")
            .sort({ createdAt: -1 })
            .limit(5)
            .lean(),
    ]);

    return {
        overview: {
            posts: {
                total: totalPosts,
                published: publishedPosts,
                draft: draftPosts,
                scheduled: scheduledPosts,
            },

            pages: {
                total: totalPages,
                published: publishedPages,
                draft: draftPages,
            },

            categories: {
                total: totalCategories,
            },

            tags: {
                total: totalTags,
            },

            subscribers: {
                total: totalSubscribers,
                active: activeSubscribers,
                unsubscribed: unsubscribedSubscribers,
            },

            comments: {
                total: totalComments,
                pending: pendingComments,
                approved: approvedComments,
                rejected: rejectedComments,
                spam: spamComments,
            },

            jobs: {
                total: totalJobs,
                published: publishedJobs,
                draft: draftJobs,
                closed: closedJobs,
            },

            applications: {
                total: totalApplications,
                new: newApplications,
                underReview: underReviewApplications,
                shortlisted: shortlistedApplications,
                selected: selectedApplications,
                rejected: rejectedApplications,
            },
        },

        recentActivity: {
            posts: recentPosts,
            applications: recentApplications,
            comments: recentComments,
        },
    };
};
