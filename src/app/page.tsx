import { detectAllFrameSequences } from "@/lib/frames";
import { SuvarnaExperience } from "@/components/SuvarnaExperience";

export default function Home() {
  const sequences = detectAllFrameSequences();

  return (
    <SuvarnaExperience
      ringUrls={sequences.ring.urls}
      necklaceUrls={sequences.necklace.urls}
    />
  );
}
