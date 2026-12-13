import type { ReactNode } from "react";
import { FileText } from "lucide-react";

/** 첫 화면의 기능 소개. 기능마다 제목 한 줄과 그 기능을 쓰는 예시 하나를 짝지어 보여준다. */
export function FeatureExamples() {
  return (
    <div className="grid gap-x-6 gap-y-10 lg:grid-cols-3">
      <Feature
        title="온라인에서 쓰고 고치기"
        description="저장해 두고 언제든 이어서 고치세요."
        exampleLabel="이력서 편집 화면 예시. 주요 작업 내용을 고치고 저장하기 버튼을 누르는 모습입니다."
      >
        <EditExample />
      </Feature>
      <Feature
        title="링크 하나로 보내기"
        description="공개로 바꾸고 주소만 보내면 됩니다."
        exampleLabel="메신저에서 이력서 링크를 보내고 상대가 바로 확인한 대화 예시입니다."
      >
        <LinkExample />
      </Feature>
      <Feature
        title="PDF 파일로 내려받기"
        description="파일 제출이 필요할 땐 PDF로 저장하세요."
        exampleLabel="한 장으로 정리된 이력서가 PDF 파일로 저장된 예시입니다."
      >
        <PdfExample />
      </Feature>
    </div>
  );
}

function Feature({ title, description, exampleLabel, children }: {
  title: string;
  description: string;
  exampleLabel: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-1 text-base text-gray-300">{description}</p>
      <div role="img" aria-label={exampleLabel} className="mt-4 flex-1 select-none">
        <div aria-hidden="true" className="h-full overflow-hidden rounded-lg border border-gray-700 bg-gray-800 lg:min-h-64">
          {children}
        </div>
      </div>
    </section>
  );
}

function EditExample() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3 border-b border-gray-700 bg-gray-900 px-4 py-2.5">
        <span className="text-xs text-gray-400">저장되지 않은 변경 사항</span>
        <span className="rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-gray-900">저장하기</span>
      </div>
      <div className="space-y-3 p-4">
        <ExampleField label="회사명">물결 스튜디오</ExampleField>
        <ExampleField label="주요 작업 내용" active>
          예약 화면 개발
          <br />
          결제 단계를 5개에서 3개로 줄임
          <span className="ml-0.5 inline-block h-4 w-px animate-blink-cursor bg-white align-text-bottom motion-reduce:animate-none" />
        </ExampleField>
      </div>
    </div>
  );
}

function ExampleField({ label, active = false, children }: { label: string; active?: boolean; children: ReactNode }) {
  return (
    <div>
      <p className="mb-1 text-xs font-medium text-gray-300">{label}</p>
      <p className={`rounded-md border bg-gray-900 px-3 py-2 text-sm leading-relaxed ${active ? "border-sky-300" : "border-gray-600"}`}>
        {children}
      </p>
    </div>
  );
}

function LinkExample() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-4 text-sm">
      <p className="self-start rounded-lg bg-gray-700 px-3 py-2">이력서 보내주실 수 있나요?</p>
      <div className="max-w-[88%] self-end rounded-lg bg-sky-300 p-3 text-gray-900">
        <p>네, 여기서 보시면 됩니다.</p>
        <p className="mt-1 font-medium break-all underline underline-offset-2">beacon-port.vercel.app/resume/…</p>
        <div className="mt-2 rounded-md bg-white px-3 py-2">
          <p className="font-bold">김하늘</p>
          <p className="text-xs text-gray-600">프론트엔드 개발자</p>
        </div>
      </div>
      <p className="self-start rounded-lg bg-gray-700 px-3 py-2">바로 열리네요. 잘 봤습니다!</p>
    </div>
  );
}

function PdfExample() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-1 items-end justify-center px-4 pt-4">
        <div className="w-56 bg-white px-5 pt-4 pb-3 text-gray-900">
          <p className="text-lg font-bold">김하늘</p>
          <p className="text-xs text-gray-600">프론트엔드 개발자</p>
          <p className="mt-2 border-t border-gray-300 pt-2 text-xs font-bold">Experience</p>
          <p className="mt-1 text-xs font-medium">물결 스튜디오</p>
          <p className="text-xs text-gray-600">2023년 3월 – 2025년 8월</p>
          <p className="mt-1.5 text-xs font-medium">모퉁이 랩</p>
          <p className="text-xs text-gray-600">2021년 3월 – 2023년 2월</p>
        </div>
      </div>
      <div className="flex items-center gap-3 border-t border-gray-700 bg-gray-900 px-4 py-3">
        <FileText className="size-6 shrink-0 text-red-400" />
        <div className="text-sm">
          <p className="font-medium">김하늘 이력서.pdf</p>
          <p className="text-xs text-gray-400">저장 완료</p>
        </div>
      </div>
    </div>
  );
}
