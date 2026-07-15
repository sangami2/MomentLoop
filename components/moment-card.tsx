import Link from "next/link";
import type { Moment } from "@/data/moments";

export function MomentCard({ moment }: { moment: Moment }) {
  return <Link href={`/moments/${moment.slug}`} className="card"><div className="art" style={{ background: `linear-gradient(135deg,${moment.colors[0]},${moment.colors[1]})` }}>{moment.topic}</div><div className="cardbody"><p className="meta">{moment.location} · {moment.views.toLocaleString()} demo views</p><h3>{moment.title}</h3><p className="meta">by @{moment.handle}</p></div></Link>;
}
