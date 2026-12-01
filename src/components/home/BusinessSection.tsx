import Link from "next/link";
import {
  ArrowRight,
  Check,
  Monitor,
  ShieldCheck,
  Laptop,
  Smartphone,
  Tablet,
  Settings2,
} from "lucide-react";

const devices = [
  {
    name: "Office Desktop 01",
    detail: "Windows PC · Main office",
    icon: Monitor,
  },
  {
    name: "Sales Laptop",
    detail: "Windows laptop · Sales team",
    icon: Laptop,
  },
  {
    name: "Office Workstation",
    detail: "Windows PC · Accounts",
    icon: Monitor,
  },
  {
    name: "Design Workstation",
    detail: "Windows PC · Design team",
    icon: Monitor,
  },
];

const benefits = [
  "View protection status across your office PCs",
  "Manage scans and security settings centrally",
  "Manage licences without visiting every desk",
];

function BusinessDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-[570px]">
      {/* Decorative background */}
      <div className="absolute -left-5 top-8 h-40 w-40 rounded-full bg-[#DCE7FF]" />
      <div className="absolute -bottom-5 right-0 h-48 w-48 rounded-full bg-[#E8EEFF]" />

      {/* Dashboard */}
      <div className="relative overflow-hidden rounded-[20px] border border-[#DCE4F1] bg-white shadow-[0_24px_65px_rgba(20,45,90,0.13)]">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#E8EDF5] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0757FF] text-white">
              <ShieldCheck size={21} />
            </div>

            <div>
              <p className="text-[13px] font-extrabold text-[#0B1738]">
                THENEXBIT
              </p>
              <p className="text-[10px] font-medium text-[#7B879C]">
                Business dashboard preview
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded-full bg-[#E5F8EF] px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#0BA66D]" />
            <span className="text-[10px] font-bold text-[#078452]">
              Protection overview
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-[17px] font-extrabold text-[#0B1738]">
                Your devices
              </h3>
              <p className="mt-1 text-[11px] text-[#7B879C]">
                Example office device overview
              </p>
            </div>

            <button
              type="button"
              className="flex items-center gap-1.5 rounded-lg border border-[#E1E7F0] px-3 py-2 text-[11px] font-bold text-[#40516F]"
            >
              <Settings2 size={14} />
              Settings
            </button>
          </div>

          {/* Overview cards */}
          <div className="mb-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#F1F5FF] p-4">
              <div className="flex items-center gap-2 text-[#0757FF]">
                <Monitor size={17} />
                <span className="text-[11px] font-semibold">
                  Device management
                </span>
              </div>
              <p className="mt-3 text-[27px] font-extrabold text-[#0B1738]">
                05
              </p>
              <p className="text-[10px] text-[#64738E]">Illustrative devices</p>
            </div>

            <div className="rounded-xl bg-[#EAF8F1] p-4">
              <div className="flex items-center gap-2 text-[#079568]">
                <ShieldCheck size={17} />
                <span className="text-[11px] font-semibold">
                  Security overview
                </span>
              </div>
              <p className="mt-3 text-[20px] font-extrabold text-[#087B55]">
                Central
              </p>
              <p className="text-[10px] text-[#64738E]">Management concept</p>
            </div>
          </div>

          {/* Device list */}
          <div className="overflow-hidden rounded-xl border border-[#E6EBF3]">
            <div className="flex items-center justify-between bg-[#F7F9FC] px-4 py-3">
              <span className="text-[11px] font-bold text-[#354563]">
                OFFICE DEVICES
              </span>
              <span className="text-[10px] font-semibold text-[#7B879C]">
                Illustrative preview
              </span>
            </div>

            {devices.map((device, index) => {
              const Icon = device.icon;

              return (
                <div
                  key={device.name}
                  className={`flex items-center justify-between gap-3 px-4 py-3 ${
                    index !== devices.length - 1
                      ? "border-b border-[#EDF0F5]"
                      : ""
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF3FF] text-[#0757FF]">
                      <Icon size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-bold text-[#172746]">
                        {device.name}
                      </p>
                      <p className="mt-0.5 truncate text-[9px] text-[#8490A5]">
                        {device.detail}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0BA66D]" />
                    <span className="text-[10px] font-semibold text-[#078452]">
                      Example
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dashboard footer */}
          <div className="mt-4 flex items-center justify-between rounded-xl bg-[#0B1738] px-4 py-3.5">
            <div className="flex items-center gap-2 text-white">
              <ShieldCheck size={17} />
              <span className="text-[11px] font-semibold">
                Centralised security management
              </span>
            </div>

            <ArrowRight size={17} className="text-[#8EAEFF]" />
          </div>
        </div>
      </div>

      {/* Floating device icon */}
      <div className="absolute -right-3 -top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E1E8F5] bg-white text-[#0757FF] shadow-[0_10px_30px_rgba(20,45,90,0.12)] sm:-right-5">
        <Tablet size={25} />
      </div>

      <div className="absolute -bottom-4 -left-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E1E8F5] bg-white text-[#0757FF] shadow-[0_10px_25px_rgba(20,45,90,0.10)]">
        <Smartphone size={21} />
      </div>
    </div>
  );
}

export default function BusinessSection() {
  return (
    <section className="w-full overflow-hidden bg-[#F3F6FB] px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-[1136px] grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
        {/* Left: Dashboard illustration */}
        <div className="order-2 min-w-0 lg:order-1">
          <BusinessDashboard />
        </div>

        {/* Right: Content */}
        <div className="order-1 lg:order-2">
          <p className="mb-4 text-[11px] font-extrabold tracking-[1.6px] text-[#0757FF]">
            WINGS AV BUSINESS
          </p>

          <h2 className="max-w-[490px] text-[34px] font-extrabold leading-[1.12] tracking-[-1.5px] text-[#0B1738] sm:text-[42px]">
            Protect every PC in the office from one screen
          </h2>

          <p className="mt-5 max-w-[490px] text-[15px] leading-[1.8] text-[#53627D] sm:text-[16px]">
            See which machines are protected, push scans and settings to all of
            them, and manage licences without visiting each desk.
          </p>

          <div className="mt-7 space-y-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DDF5E9] text-[#079568]">
                  <Check size={13} strokeWidth={3} />
                </span>

                <p className="text-[13px] font-medium leading-6 text-[#354563] sm:text-[14px]">
                  {benefit}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/contact"
            className="mt-8 inline-flex h-[54px] items-center justify-center gap-3 rounded-full bg-[#0757FF] px-7 text-[14px] font-bold text-white shadow-[0_7px_18px_rgba(7,87,255,0.15)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#0049DC] hover:shadow-lg"
          >
            Get a business quote
            <ArrowRight size={18} />
          </Link>

          <p className="mt-4 text-[11px] text-[#8490A5]">
            Contact our team to discuss business protection requirements.
          </p>
        </div>
      </div>
    </section>
  );
}
