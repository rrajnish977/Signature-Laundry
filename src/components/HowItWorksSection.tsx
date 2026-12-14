import MediaFrame from "./MediaFrame";
import steamPressStudioImg from "../assets/images/crisp_steam_press_studio_1797182839354.jpg";

interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

const STEPS: WorkflowStep[] = [
  {
    number: "01",
    title: "Select Your Trial or Monthly Pass",
    description:
      "Start with the ₹399 10-Cloth Trial or choose a 30-cloth or 60-cloth monthly pass based on your household load.",
  },
  {
    number: "02",
    title: "Doorstep Pickup & Piece Count",
    description:
      "Our Faridabad rider picks up your laundry at your chosen slot and counts every garment clearly at your door.",
  },
  {
    number: "03",
    title: "Separate Wash & Crisp Steam Press",
    description:
      "Your load is washed separately with collar and stain attention, thoroughly dried, and finished with steam pressing.",
  },
  {
    number: "04",
    title: "Delivered Crisp Within 48 Hours",
    description:
      "Get a WhatsApp heads-up before delivery and receive neatly folded, ready-to-wear clothes back in 48 hours.",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-white py-20 sm:py-24 lg:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                How It Works
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                Four simple steps from pickup to crisp return.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                A predictable 48-hour workflow with doorstep garment counting
                and clear WhatsApp confirmation at every stage.
              </p>
            </div>

            <MediaFrame
              src={steamPressStudioImg}
              alt="Garment care specialist steam-pressing a crisp cotton shirt in our Faridabad studio"
              aspectClass="aspect-[4/3]"
            />
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-slate-200 border-y border-slate-200">
              {STEPS.map((step) => (
                <li
                  key={step.number}
                  className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 items-baseline"
                >
                  <span className="sm:col-span-2 text-2xl font-bold tracking-tight text-blue-700 tabular-nums">
                    {step.number}
                  </span>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h3 className="text-base font-bold text-slate-950">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
