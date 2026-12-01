"use client";

import { useEffect, useState } from "react";
import { usePortal } from "./portal-context";
import { PortalIcon } from "./portal-icons";

const roleSteps = {
  student: [
    [".brand", "Your student workspace", "Use the navigation to manage your team, mentor support, messages and your project handoff."],
    [".nav", "Track your project", "Open My Team to keep details current, then use Handoff to submit your final work."],
    [".topbar", "Find anything quickly", "Search pages and project information from the top bar whenever you need it."],
  ],
  teacher: [
    [".brand", "Your mentor workspace", "Your navigation is focused on assigned teams, feedback, support, and evaluation work."],
    [".nav", "Support your teams", "Open Assigned Teams to review progress and respond to any support requests."],
    [".topbar", "Stay oriented", "Use the page title and search bar to move quickly between mentoring tasks."],
  ],
  evaluator: [
    [".brand", "Your evaluator workspace", "You have quick access to assigned evaluations, scoring and official results."],
    [".nav", "Score consistently", "Open Assigned Evaluations to see your panel work, then use Scoring to submit a rubric."],
    [".topbar", "Navigate quickly", "Use search to locate a team, schedule or scoring page without scrolling through the menu."],
  ],
  admin: [
    [".brand", "Your admin workspace", "Manage people, teams, schedules, evaluation, reports and portal settings from here."],
    [".nav", "Manage the event", "The grouped navigation keeps people, event setup, communication and reports in one place."],
    [".topbar", "Find records faster", "Use search to jump to management pages and project information from any screen."],
  ],
} as const;

export function PortalTour() {
  const { currentUser } = usePortal();
  const storageKey = `rcaPortalTourSeen:${currentUser.id}`;
  const [open, setOpen] = useState(() => typeof window !== "undefined" && !localStorage.getItem(storageKey));
  const [step, setStep] = useState(0);
  const steps = roleSteps[currentUser.role];

  const finish = () => {
    document.querySelector(".tour-target")?.classList.remove("tour-target");
    localStorage.setItem(storageKey, "true");
    setOpen(false);
  };
  useEffect(() => {
    if (!open) return;
    document.querySelector(".tour-target")?.classList.remove("tour-target");
    const target = document.querySelector(steps[step][0]);
    target?.classList.add("tour-target");
    return () => target?.classList.remove("tour-target");
  }, [open, step, steps]);

  return (
    <>
      {open && (
        <div className="portal-tour" role="presentation">
          <section className="tour-card tour-card-enter" role="dialog" aria-modal="true" aria-label="Portal guided tour" data-pointer="top">
            <div className="tour-topline"><div className="tour-icon"><PortalIcon name="help" /></div><div><span className="tour-eyebrow">Guided tour</span><span className="tour-count">{step + 1} / {steps.length}</span></div></div>
            <h2 className="tour-title">{steps[step][1]}</h2>
            <p className="tour-copy">{steps[step][2]}</p>
            <div className="tour-progress" aria-label="Tour progress">{steps.map((_, index) => <i key={index} className={index === step ? "active" : index < step ? "complete" : ""} />)}</div>
            <div className="tour-actions"><button className="tour-skip" type="button" onClick={finish}>Skip tour</button><div className="tour-navigation"><button className="tour-back" type="button" disabled={!step} onClick={() => setStep(step - 1)}>Back</button><button className="tour-next" type="button" onClick={() => step === steps.length - 1 ? finish() : setStep(step + 1)}>{step === steps.length - 1 ? "Finish tour" : "Next"}</button></div></div>
          </section>
        </div>
      )}
    </>
  );
}
