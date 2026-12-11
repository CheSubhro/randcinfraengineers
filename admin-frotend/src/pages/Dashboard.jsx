
import { useEffect, useState } from "react";

import {
	FileText,
	Files,
	FolderTree,
	Tags,
	Users,
	MessageSquare,
	BriefcaseBusiness,
	ClipboardList,
	RefreshCw,
	Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

import { getDashboardOverview } from "@/services/dashboardService";

const getErrorMessage = (error) =>
	error?.response?.data?.message ||
	error?.message ||
	"Failed to load dashboard data.";

const formatDate = (date) => {
	if (!date) return "—";

	return new Date(date).toLocaleDateString("en-IN", {
		day: "numeric",
		month: "short",
		year: "numeric",
	});
};

const statusVariant = {
	published: "default",
	approved: "default",
	active: "default",
	new: "secondary",
	pending: "secondary",
	draft: "secondary",
	scheduled: "outline",
	rejected: "destructive",
	spam: "destructive",
	closed: "outline",
	selected: "default",
	shortlisted: "default",
	"under-review": "secondary",
};

	function StatCard({ title, value, description, icon: Icon }) {
		return (
			<Card>
			<CardContent className="flex items-center justify-between p-5">
				<div className="space-y-1">
				<p className="text-sm font-medium text-muted-foreground">
					{title}
				</p>

				<p className="text-2xl font-semibold tracking-tight tabular-nums">
					{value ?? 0}
				</p>

				<p className="text-xs text-muted-foreground">
					{description}
				</p>
				</div>

				<div className="rounded-xl bg-primary/10 p-3 text-primary">
				<Icon className="h-5 w-5" />
				</div>
			</CardContent>
			</Card>
		);
	}

	function BreakdownCard({ title, items }) {
		const total = items.reduce(
			(sum, item) => sum + (item.value || 0),
			0
	);

	return (
		<Card>
		<CardHeader>
			<CardTitle className="text-base">{title}</CardTitle>
		</CardHeader>

		<CardContent className="space-y-4">
			{items.map((item) => {
			const percentage = total
				? (item.value / total) * 100
				: 0;

			return (
				<div key={item.label} className="space-y-2">
				<div className="flex items-center justify-between text-sm">
					<span className="text-muted-foreground">
					{item.label}
					</span>

					<span className="font-medium tabular-nums">
					{item.value || 0}
					</span>
				</div>

				<div className="h-2 overflow-hidden rounded-full bg-muted">
					<div
					className="h-full rounded-full bg-primary transition-all"
					style={{ width: `${percentage}%` }}
					/>
				</div>
				</div>
			);
			})}
		</CardContent>
		</Card>
	);
	}

	function RecentActivityCard({
	title,
	items,
	emptyMessage,
	renderItem,
	}) {
	return (
		<Card>
		<CardHeader>
			<CardTitle className="text-base">{title}</CardTitle>
		</CardHeader>

		<CardContent>
			{items?.length ? (
			<div className="divide-y">
				{items.map((item) => (
				<div key={item._id} className="py-3 first:pt-0 last:pb-0">
					{renderItem(item)}
				</div>
				))}
			</div>
			) : (
			<p className="py-6 text-center text-sm text-muted-foreground">
				{emptyMessage}
			</p>
			)}
		</CardContent>
		</Card>
	);
	}

	export default function Dashboard() {
	const [dashboard, setDashboard] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const fetchDashboard = async () => {
		try {
		setLoading(true);
		setError("");

		const response = await getDashboardOverview();
		setDashboard(response?.data || null);
		} catch (err) {
		setError(getErrorMessage(err));
		} finally {
		setLoading(false);
		}
	};

	useEffect(() => {
		fetchDashboard();
	}, []);

	if (loading && !dashboard) {
		return (
		<div className="flex min-h-[50vh] items-center justify-center">
			<div className="flex items-center gap-2 text-sm text-muted-foreground">
			<Loader2 className="h-5 w-5 animate-spin" />
			Loading dashboard...
			</div>
		</div>
		);
	}

	if (error && !dashboard) {
		return (
		<div className="space-y-4">
			<div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
			{error}
			</div>

			<Button onClick={fetchDashboard}>
			<RefreshCw className="mr-2 h-4 w-4" />
			Try Again
			</Button>
		</div>
		);
	}

	const overview = dashboard?.overview || {};
	const activity = dashboard?.recentActivity || {};

		const stats = [
			{
			title: "Total Posts",
			value: overview.posts?.total,
			description: `${overview.posts?.published || 0} published`,
			icon: FileText,
			},
			{
			title: "Total Pages",
			value: overview.pages?.total,
			description: `${overview.pages?.published || 0} published`,
			icon: Files,
			},
			{
			title: "Categories",
			value: overview.categories?.total,
			description: "Total categories",
			icon: FolderTree,
			},
			{
			title: "Tags",
			value: overview.tags?.total,
			description: "Total tags",
			icon: Tags,
			},
			{
			title: "Subscribers",
			value: overview.subscribers?.total,
			description: `${overview.subscribers?.active || 0} active`,
			icon: Users,
			},
			{
			title: "Comments",
			value: overview.comments?.total,
			description: `${overview.comments?.pending || 0} pending review`,
			icon: MessageSquare,
			},
			{
			title: "Job Openings",
			value: overview.jobs?.total,
			description: `${overview.jobs?.published || 0} published`,
			icon: BriefcaseBusiness,
			},
			{
			title: "Applications",
			value: overview.applications?.total,
			description: `${overview.applications?.new || 0} new applications`,
			icon: ClipboardList,
			},
		];

		return (
			<div className="space-y-6">
			{/* Header */}
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<div>
				<h1 className="text-2xl font-semibold tracking-tight">
					Dashboard
				</h1>

				<p className="text-sm text-muted-foreground">
					Overview of your website content and activities.
				</p>
				</div>

				<Button
				variant="outline"
				onClick={fetchDashboard}
				disabled={loading}
				>
				<RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
				Refresh
				</Button>
			</div>

			{error && (
				<div className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
				{error}
				</div>
			)}

			{/* Overview Statistics */}
			<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
				{stats.map((stat) => (
				<StatCard key={stat.title} {...stat} />
				))}
			</div>

			{/* Content Breakdown */}
			<div>
				<h2 className="mb-4 text-lg font-semibold tracking-tight">
				Content Overview
				</h2>

				<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
				<BreakdownCard
					title="Posts"
					items={[
					{ label: "Published", value: overview.posts?.published },
					{ label: "Draft", value: overview.posts?.draft },
					{ label: "Scheduled", value: overview.posts?.scheduled },
					]}
				/>

				<BreakdownCard
					title="Subscribers"
					items={[
					{ label: "Active", value: overview.subscribers?.active },
					{ label: "Unsubscribed", value: overview.subscribers?.unsubscribed },
					]}
				/>

				<BreakdownCard
					title="Comments"
					items={[
					{ label: "Pending", value: overview.comments?.pending },
					{ label: "Approved", value: overview.comments?.approved },
					{ label: "Rejected", value: overview.comments?.rejected },
					{ label: "Spam", value: overview.comments?.spam },
					]}
				/>

				<BreakdownCard
					title="Job Openings"
					items={[
					{ label: "Published", value: overview.jobs?.published },
					{ label: "Draft", value: overview.jobs?.draft },
					{ label: "Closed", value: overview.jobs?.closed },
					]}
				/>

				<BreakdownCard
					title="Applications"
					items={[
					{ label: "New", value: overview.applications?.new },
					{ label: "Under Review", value: overview.applications?.underReview },
					{ label: "Shortlisted", value: overview.applications?.shortlisted },
					{ label: "Selected", value: overview.applications?.selected },
					{ label: "Rejected", value: overview.applications?.rejected },
					]}
				/>

				<BreakdownCard
					title="Pages"
					items={[
					{ label: "Published", value: overview.pages?.published },
					{ label: "Draft", value: overview.pages?.draft },
					]}
				/>
				</div>
			</div>

			{/* Recent Activity */}
			<div>
				<h2 className="mb-4 text-lg font-semibold tracking-tight">
				Recent Activity
				</h2>

				<div className="grid gap-4 xl:grid-cols-2">
				<RecentActivityCard
					title="Recent Posts"
					items={activity.posts}
					emptyMessage="No posts available."
					renderItem={(post) => (
					<div className="flex items-start justify-between gap-3">
						<div className="min-w-0">
						<p className="line-clamp-2 text-sm font-medium">
							{post.title}
						</p>
						<p className="mt-1 text-xs text-muted-foreground">
							{formatDate(post.createdAt)}
						</p>
						</div>

						<Badge variant={statusVariant[post.status] || "outline"}>
						{post.status}
						</Badge>
					</div>
					)}
				/>

				<RecentActivityCard
					title="Recent Applications"
					items={activity.applications}
					emptyMessage="No applications available."
					renderItem={(application) => (
					<div className="flex items-start justify-between gap-3">
						<div className="min-w-0">
						<p className="text-sm font-medium">
							{application.applicantName}
						</p>
						<p className="mt-1 truncate text-xs text-muted-foreground">
							{application.jobId?.title || "Job not available"}
						</p>
						<p className="mt-1 text-xs text-muted-foreground">
							{formatDate(application.createdAt)}
						</p>
						</div>

						<Badge variant={statusVariant[application.status] || "outline"}>
						{application.status}
						</Badge>
					</div>
					)}
				/>

				<RecentActivityCard
					title="Recent Comments"
					items={activity.comments}
					emptyMessage="No comments available."
					renderItem={(comment) => (
					<div className="flex items-start justify-between gap-3">
						<div className="min-w-0">
						<p className="text-sm font-medium">
							{comment.name}
						</p>
						<p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
							{comment.content}
						</p>
						<p className="mt-1 truncate text-xs text-muted-foreground">
							{comment.postId?.title || "Post not available"}
						</p>
						</div>

						<Badge variant={statusVariant[comment.status] || "outline"}>
						{comment.status}
						</Badge>
					</div>
					)}
				/>
				</div>
			</div>
			</div>
		);
	}
