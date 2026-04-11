import IconScy from "@/components/ui/icons/IconScy"

export default function Logo() {
  return (
    <div className="text-3xl flex items-center">
      <span>
        <IconScy size={35} className="bg-emerald-500 text-zinc-100 rounded-sm" />
      </span>
      <span className="text-foreground/80 font-thin">Pay</span>
    </div>
  )
}
