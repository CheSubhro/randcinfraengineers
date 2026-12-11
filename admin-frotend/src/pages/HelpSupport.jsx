
import {
    BookOpen,
    FileText,
    BriefcaseBusiness,
    Users,
    MessageSquare,
    Mail,
    HelpCircle,
    ChevronDown,
    ShieldCheck,
    Image,
    Send,
    LayoutDashboard,
    ExternalLink,
} from "lucide-react";

import { Link } from "react-router-dom";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const guides = [
    {
        title: "Dashboard",
        description: "View website statistics, recent activities and overall performance.",
        icon: LayoutDashboard,
        to: "/dashboard",
    },
    {
        title: "Posts Management",
        description: "Create, edit, publish and manage website blog posts.",
        icon: FileText,
        to: "/posts",
    },
    {
        title: "Pages Management",
        description: "Manage website pages, page content, images and SEO information.",
        icon: BookOpen,
        to: "/pages",
    },
    {
        title: "Job Openings",
        description: "Create job vacancies and manage their publishing status.",
        icon: BriefcaseBusiness,
        to: "/careers/jobs",
    },
    {
        title: "Job Applications",
        description: "Review applications, update candidate status and download resumes.",
        icon: Users,
        to: "/careers/applications",
    },
    {
        title: "Comments",
        description: "Review, approve, reject and reply to visitor comments.",
        icon: MessageSquare,
        to: "/comments",
    },
    {
        title: "Subscribers",
        description: "View subscribers and manage their subscription status.",
        icon: Send,
        to: "/subscribers",
    },
];

const faqs = [
    {
        question: "How do I create a new post?",
        answer:
            "Go to Posts from the sidebar and click the New Post button. Add the title, content, category, tags and featured image. You can save it as a draft or publish it.",
    },
    {
        question: "How can I edit an existing page?",
        answer:
            "Open Pages from the sidebar. Find the page you want to update and click its Edit option. After making changes, save or publish the page.",
    },
    {
        question: "Why is my image upload failing?",
        answer:
            "Check that the image is in JPEG, PNG or WebP format and does not exceed the 5 MB upload limit. Also check your internet connection.",
    },
    {
        question: "How do I publish a job opening?",
        answer:
            "Open Careers → Job Openings, create or edit a job and save it. Use the Publish action when the job information is ready.",
    },
    {
        question: "How can I download an applicant's resume?",
        answer:
            "Go to Careers → Applications, open the applicant's details and use the resume download option if a resume is available.",
    },
    {
        question: "What happens when a visitor submits a comment?",
        answer:
            "New visitor comments are added with Pending status. Review the comment from the Comments page and approve, reject or mark it as spam.",
    },
    {
        question: "Can I permanently delete a record?",
        answer:
            "Some records may be permanently deleted. Always review the confirmation dialog before proceeding, because deleted records may not be recoverable.",
    },
    {
        question: "What should I do if the Admin Panel is not working?",
        answer:
            "Refresh the page and check your internet connection. If the issue continues, contact your system administrator with the page name and a description of the problem.",
    },
];

function GuideCard({ guide }) {
    const Icon = guide.icon;

    return (
        <Card className="group border-slate-200 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md">
            <CardContent className="flex h-full flex-col p-5">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                </div>

                <h3 className="font-semibold text-slate-900">{guide.title}</h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                    {guide.description}
                </p>

                <Button
                    variant="ghost"
                    size="sm"
                    nativeButton={false}
                    render={<Link to={guide.to} />}
                    className="mt-4 w-fit px-0 text-primary hover:bg-transparent hover:text-primary/80"
                >
                    Open section
                    <ExternalLink className="ml-2 h-3.5 w-3.5" />
                </Button>
            </CardContent>
        </Card>
    );
}

function FAQItem({ item }) {
    return (
        <details className="group border-b border-slate-200 last:border-0">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold text-slate-800 marker:hidden">
                <span>{item.question}</span>

                <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
            </summary>

            <p className="pb-4 pr-8 text-sm leading-6 text-slate-600">
                {item.answer}
            </p>
        </details>
    );
}

export default function HelpSupport() {
    return (
        <div className="space-y-8 pb-8">
            {/* Page Header */}
            <div>
                <div className="mb-3 flex items-center gap-2">
                    <Badge variant="secondary">Support Center</Badge>
                    <span className="text-xs text-slate-500">Admin Panel</span>
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                    Help & Support
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                    Find helpful guides, learn how to use the Admin Panel and get
                    assistance when you need it.
                </p>
            </div>

            {/* Quick Help Banner */}
            <Card className="overflow-hidden border-0 bg-primary text-primary-foreground shadow-sm">
                <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                        <div className="rounded-xl bg-white/15 p-3">
                            <HelpCircle className="h-6 w-6" />
                        </div>

                        <div>
                            <h2 className="text-lg font-semibold">Need help using the Admin Panel?</h2>
                            <p className="mt-1 max-w-xl text-sm leading-6 text-primary-foreground/80">
                                Explore the guides below or check the frequently asked
                                questions to find a solution.
                            </p>
                        </div>
                    </div>

                    <Button
                        variant="secondary"
                        nativeButton={false}
                        render={<a href="#faq" />}
                        className="shrink-0"
                    >
                        Browse FAQs
                    </Button>
                </CardContent>
            </Card>

            {/* User Guides */}
            <section className="space-y-4">
                <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                        User Guides
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                        Quick access to the different sections of your Admin Panel.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {guides.map((guide) => (
                        <GuideCard key={guide.title} guide={guide} />
                    ))}
                </div>
            </section>

            <Separator />

            {/* FAQs */}
            <section id="faq" className="scroll-mt-24 space-y-4">
                <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                        Frequently Asked Questions
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                        Answers to common questions about using the Admin Panel.
                    </p>
                </div>

                <Card className="border-slate-200 shadow-sm">
                    <CardContent className="px-5 py-1">
                        {faqs.map((item) => (
                            <FAQItem key={item.question} item={item} />
                        ))}
                    </CardContent>
                </Card>
            </section>

            {/* Contact Support */}
            <section>
                <Card className="border-slate-200 shadow-sm">
                    <CardContent className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-start gap-4">
                            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                                <Mail className="h-6 w-6" />
                            </div>

                            <div>
                                <h2 className="font-semibold text-slate-900">
                                    Still need assistance?
                                </h2>
                                <p className="mt-1 max-w-xl text-sm leading-6 text-slate-600">
                                    Contact your system administrator for technical issues,
                                    access problems or other support requests.
                                </p>
                            </div>
                        </div>

                        <Badge variant="outline" className="w-fit gap-2 px-3 py-2">
                            <ShieldCheck className="h-4 w-4 text-emerald-600" />
                            Admin Support
                        </Badge>
                    </CardContent>
                </Card>
            </section>

            {/* Footer Information */}
            <div className="flex items-center justify-center gap-2 pb-2 text-xs text-slate-500">
                <Image className="h-3.5 w-3.5" />
                R&C Infra Engineers · Admin Help Center
            </div>
        </div>
    );
}
