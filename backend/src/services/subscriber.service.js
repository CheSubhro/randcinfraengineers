import mongoose from "mongoose";
import { Subscriber } from "../models/subscriber.model.js";
import { ApiError } from "../utils/ApiError.js";
import HttpStatus from "../utils/HttpStatus.js";

const ALLOWED_STATUSES = ["active", "unsubscribed"];

const validateSubscriberId = (id) => {
    if (!mongoose.isValidObjectId(id)) {
        throw new ApiError(HttpStatus.BAD_REQUEST, "Invalid subscriber ID");
    }
};

const getPagination = (query = {}) => {
    const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
    const limit = Math.min(
        100,
        Math.max(1, Number.parseInt(query.limit, 10) || 10)
    );

    return { page, limit };
};

// PUBLIC: CREATE OR REACTIVATE SUBSCRIBER
const createSubscriberService = async (payload) => {
    const email = payload.email.toLowerCase().trim();
    const now = new Date();

    let subscriber = await Subscriber.findOne({ email });

    if (subscriber) {
        if (subscriber.status === "active") {
            return {
                subscriber,
                alreadySubscribed: true,
            };
        }

        if (payload.name?.trim()) {
            subscriber.name = payload.name.trim();
        }

        subscriber.status = "active";
        subscriber.consentAt = now;
        subscriber.subscribedAt = now;
        subscriber.unsubscribedAt = null;

        await subscriber.save();

        return {
            subscriber,
            alreadySubscribed: false,
        };
    }

    try {
        subscriber = await Subscriber.create({
            name: payload.name?.trim() || "",
            email,
            status: "active",
            source: "website",
            consentAt: now,
            subscribedAt: now,
            unsubscribedAt: null,
        });

        return {
            subscriber,
            alreadySubscribed: false,
        };
    } catch (error) {
        if (error.code === 11000) {
            throw new ApiError(
                HttpStatus.CONFLICT,
                "This email address is already subscribed"
            );
        }

        throw error;
    }
};

// ADMIN: GET ALL SUBSCRIBERS
const getSubscribersService = async (query = {}) => {
    const { page, limit } = getPagination(query);
    const filter = {};

    if (ALLOWED_STATUSES.includes(query.status)) {
        filter.status = query.status;
    }

    if (query.search?.trim()) {
        const search = query.search.trim();
        const searchRegex = new RegExp(
            search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
            "i"
        );

        filter.$or = [{ name: searchRegex }, { email: searchRegex }];
    }

    const skip = (page - 1) * limit;

    const [subscribers, total] = await Promise.all([
        Subscriber.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .lean(),
        Subscriber.countDocuments(filter),
    ]);

    return {
        subscribers,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
            hasNextPage: page * limit < total,
            hasPrevPage: page > 1,
        },
    };
};

// ADMIN: GET SUBSCRIBER BY ID
const getSubscriberByIdService = async (id) => {
    validateSubscriberId(id);

    const subscriber = await Subscriber.findById(id).lean();

    if (!subscriber) {
        throw new ApiError(HttpStatus.NOT_FOUND, "Subscriber not found");
    }

    return subscriber;
};

// ADMIN: UPDATE SUBSCRIBER STATUS
const updateSubscriberStatusService = async (id, status) => {
    validateSubscriberId(id);

    if (!ALLOWED_STATUSES.includes(status)) {
        throw new ApiError(HttpStatus.BAD_REQUEST, "Invalid subscriber status");
    }

    const subscriber = await Subscriber.findById(id);

    if (!subscriber) {
        throw new ApiError(HttpStatus.NOT_FOUND, "Subscriber not found");
    }

    subscriber.status = status;

    if (status === "unsubscribed") {
        subscriber.unsubscribedAt = new Date();
    } else {
        subscriber.unsubscribedAt = null;
        subscriber.subscribedAt = new Date();
    }

    await subscriber.save();

    return subscriber;
};

// ADMIN: DELETE SUBSCRIBER
const deleteSubscriberService = async (id) => {
    validateSubscriberId(id);

    const subscriber = await Subscriber.findById(id);

    if (!subscriber) {
        throw new ApiError(HttpStatus.NOT_FOUND, "Subscriber not found");
    }

    await subscriber.deleteOne();

    return subscriber;
};

export {
    createSubscriberService,
    getSubscribersService,
    getSubscriberByIdService,
    updateSubscriberStatusService,
    deleteSubscriberService,
};
