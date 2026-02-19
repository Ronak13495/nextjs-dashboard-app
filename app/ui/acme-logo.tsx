import { GlobeAltIcon } from '@heroicons/react/24/outline';
import { MusicalNoteIcon }  from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';

export default function AcmeLogo() {
  return (
    <div
      className={`${lusitana.className} flex flex-row items-center leading-none text-white`}
    >
      <MusicalNoteIcon className="h-12 w-12 mr-5" />
      <p className="text-[44px]">Music Teachers Association</p>
    </div>
  );
}
