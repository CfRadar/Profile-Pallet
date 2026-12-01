import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { QuoteStage } from "@/components/detail/QuoteStage";
import { DetailStage } from "@/components/detail/DetailStage";
import { useYear } from "@/context/YearContext";
import {
  getAdjacentProfiles,
  getProfileById,
  getProfileQuote,
} from "@/data/profiles";
import type { ProfileRecord, YearKey } from "@/types/profile";

function isValidYear(y: string | undefined): y is YearKey {
  return y === "1st" || y === "2nd" || y === "3rd";
}

export function ProfilePage() {
  const { year: yearParam, id } = useParams<{ year: string; id: string }>();
  const navigate = useNavigate();
  const { setYear } = useYear();
  const [stage, setStage] = useState<"quote" | "details">("quote");

  const validYear: YearKey = isValidYear(yearParam) ? yearParam : "1st";

  useEffect(() => {
    if (isValidYear(yearParam)) {
      setYear(yearParam);
    }
  }, [yearParam, setYear]);

  // Every new detail view starts at Stage 1
  useEffect(() => {
    setStage("quote");
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [validYear, id]);

  const profile = id ? getProfileById(validYear, id) : undefined;

  if (!profile) {
    return (
      <div className="mx-auto flex flex-1 flex-col items-center justify-center gap-4 px-4 py-12 text-center">
        <h1 className="text-xl font-bold text-white">Participant not found</h1>
        <p className="text-sm text-muted-foreground">
          The requested profile could not be located in {validYear} year.
        </p>
        <Button
          type="button"
          onClick={() => navigate("/")}
          className="min-h-[44px] rounded-xl"
        >
          Back to Podium
        </Button>
      </div>
    );
  }

  const quote = getProfileQuote(profile);
  const { prev, next } = getAdjacentProfiles(validYear, profile.id);

  const handleNavigateProfile = (target: ProfileRecord) => {
    navigate(`/profile/${target.year}/${target.id}`);
  };

  return (
    <AnimatePresence mode="wait">
      {stage === "quote" ? (
        <QuoteStage
          key={`quote-${profile.year}-${profile.id}`}
          quote={quote}
          participantName={profile.name}
          onContinue={() => setStage("details")}
        />
      ) : (
        <DetailStage
          key={`details-${profile.year}-${profile.id}`}
          profile={profile}
          prevProfile={prev}
          nextProfile={next}
          onNavigateProfile={handleNavigateProfile}
        />
      )}
    </AnimatePresence>
  );
}
