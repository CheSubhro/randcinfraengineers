import { asyncHandler } from "../utils/AsyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { getDashboardOverviewService } from "../services/dashboard.service.js";

// GET DASHBOARD OVERVIEW
const getDashboardOverview = asyncHandler(async (req, res) => {
    const dashboard = await getDashboardOverviewService();

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                dashboard,
                "Dashboard data fetched successfully"
            )
        );
});

export { getDashboardOverview };
