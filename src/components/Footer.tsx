import { Heart } from 'lucide-react';
import { saveTheDateData } from '../data/saveTheDateData';

export function Footer() {
  return (
    <footer className="safe-bottom border-t-2 border-[#78C6C4]/60 bg-gradient-to-b from-[#CFE8E5] to-[#C2E1E6] px-5 pt-14 text-center">
      <p className="font-editorial text-4xl text-[#1E3436]">
        {saveTheDateData.couple.groomFirst}{' '}
        <span className="italic text-[#438F91]">&amp;</span>{' '}
        {saveTheDateData.couple.brideFirst}
      </p>
      <p className="mt-2 text-xs font-medium uppercase tracking-[0.26em] text-[#22585B]">
        {saveTheDateData.date.shortDate}
      </p>
      {saveTheDateData.couple.hashtag && (
        <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7B34]">
          {saveTheDateData.couple.hashtag}
        </p>
      )}
      <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-[#587173]">
        <span>Made with</span>
        <Heart className="h-3.5 w-3.5 fill-[#C39B4A] text-[#C39B4A]" />
        <span>for our family &amp; friends</span>
      </p>
    </footer>
  );
}
