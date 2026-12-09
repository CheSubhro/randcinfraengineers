
import { Badge } from "@/components/ui/badge";

export default function PageStatusBadge({ status }) {
  const isPublished = status === "published";

  return (
    <Badge variant={isPublished ? "default" : "secondary"}>
      {isPublished ? "Published" : "Draft"}
    </Badge>
  );
}
