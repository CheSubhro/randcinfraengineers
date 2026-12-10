import {
    createSubscriberService,
    getSubscribersService,
    getSubscriberByIdService,
    updateSubscriberStatusService,
    deleteSubscriberService,
} from "../services/subscriber.service.js";
import {
    createSubscriberSchema,
    updateSubscriberStatusSchema,
    subscriberQuerySchema,
} from "../schemas/subscriber.schema.js";
import { asyncHandler } from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import HttpStatus from "../utils/HttpStatus.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const validatePayload = (schema, body) => {
    const result = schema.safeParse(body);

    if (!result.success) {
        const message = result.error.issues
            .map((issue) => issue.message)
            .join(", ");

        throw new ApiError(HttpStatus.BAD_REQUEST, message);
    }

    return result.data;
};

// PUBLIC: CREATE SUBSCRIBER
const createSubscriber = asyncHandler(async (req, res) => {
    const payload = validatePayload(createSubscriberSchema, req.body);
    const result = await createSubscriberService(payload);

    const message = result.alreadySubscribed
        ? "You are already subscribed"
        : "Subscription successful";

    return res.status(HttpStatus.OK).json(
        new ApiResponse(
            HttpStatus.OK,
            {
                subscriber: {
                    _id: result.subscriber._id,
                    name: result.subscriber.name,
                    email: result.subscriber.email,
                    status: result.subscriber.status,
                },
            },
            message
        )
    );
});

// ADMIN: GET ALL SUBSCRIBERS
const getSubscribers = asyncHandler(async (req, res) => {
    const query = validatePayload(subscriberQuerySchema, req.query);
    const result = await getSubscribersService(query);

    return res.status(HttpStatus.OK).json({
        statusCode: HttpStatus.OK,
        success: true,
        message: "Subscribers fetched successfully",
        data: result.subscribers,
        pagination: result.pagination,
    });
});

// ADMIN: GET SINGLE SUBSCRIBER BY ID
const getSubscriberById = asyncHandler(async (req, res) => {
    const subscriber = await getSubscriberByIdService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                subscriber,
                "Subscriber fetched successfully"
            )
        );
});

// ADMIN: UPDATE SUBSCRIBER STATUS
const updateSubscriberStatus = asyncHandler(async (req, res) => {
    const payload = validatePayload(updateSubscriberStatusSchema, req.body);
    const subscriber = await updateSubscriberStatusService(
        req.params.id,
        payload.status
    );

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                subscriber,
                "Subscriber status updated successfully"
            )
        );
});

// ADMIN: DELETE SUBSCRIBER
const deleteSubscriber = asyncHandler(async (req, res) => {
    await deleteSubscriberService(req.params.id);

    return res
        .status(HttpStatus.OK)
        .json(
            new ApiResponse(
                HttpStatus.OK,
                null,
                "Subscriber deleted successfully"
            )
        );
});

export {
    createSubscriber,
    getSubscribers,
    getSubscriberById,
    updateSubscriberStatus,
    deleteSubscriber,
};
