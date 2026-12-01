import type { NoteBlock, NoteSection } from "@/data/notes";

export type NotebookLanguage = "en" | "zh-TW";
export type BilingualNotebook = Record<NotebookLanguage, { title: string; intro: string; sections: NoteSection[] }>;

const bullets = (...items: string[]): NoteBlock => ({ type: "bullets", items });
const paragraph = (text: string): NoteBlock => ({ type: "paragraph", text });
const source = (label: string, url: string): NoteBlock => ({ type: "link", label, url });

const entries: { id: string; en: { title: string; blocks: NoteBlock[] }; zh: { title: string; blocks: NoteBlock[] } }[] = [
  {
    id: "clinical-problem",
    en: { title: "Clinical problem & user needs", blocks: [
      paragraph("Role in these working notes: clinical development. Dentists sometimes need awkward postures to see and treat a patient. Repeated alarms for every deviation could interrupt care; the proposed system should consider how long a posture is sustained before alerting."),
      bullets("The main concern is accumulated muscle tension and long-term neck and shoulder discomfort from sustained working postures.", "Primary users: practising dentists. Secondary users: dental students, whose habits begin during clinical training.", "Validate the problem with dentists and students: do they recognise the risk, and what would motivate them to change?"),
    ] },
    zh: { title: "臨床痛點與使用者需求", blocks: [
      paragraph("本工作筆記的角色：臨床開發。牙醫師有時必須採用不理想的姿勢，才能看清並完成治療。若每次姿勢偏離就發出警報，可能干擾看診；因此，提案應考量姿勢持續時間，超過一段時間再提醒。"),
      bullets("核心問題是長時間維持特定姿勢，累積肌肉緊繃，並可能導致長期肩頸不適。", "主要使用者為執業牙醫師；次要使用者為牙醫學生，因為工作習慣從臨床訓練時期就開始形成。", "透過牙醫師與學生訪談確認：是否意識到風險，以及什麼因素會促使他們改善姿勢？"),
    ] },
  },
  {
    id: "clinical-evidence",
    en: { title: "Literature & evidence to verify", blocks: [
      paragraph("The source notes record the following literature figures: 72% of dentists reported neck or shoulder pain or headaches in a 1990 study; a 2018 study of dental professionals in Western countries reported neck pain (58.5%), lower-back pain (56.4%), shoulder pain (43.1%), and upper-back pain (41.1%). These are cited research figures, not results from this project."),
      source("Literature reference recorded in the notes", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9910811/"),
      paragraph("The notes also cite 20° of neck flexion as a possible high-risk threshold, and working head angles of 38°–62.5°. Measuring angle together with exposure duration may help identify risk before pain appears. Validate thresholds before using them in a clinical product."),
      paragraph("The source names “Postural Risks in Dental Practice: An Assessment of Musculoskeletal Health” (Sensors, 2024), but pairs it with a different publisher link. The title–link match remains to be verified."),
      source("Posture reference link supplied in the notes", "https://www.tandfonline.com/doi/abs/10.1080/00140139.2021.1976847"),
    ] },
    zh: { title: "文獻數據與待確認證據", blocks: [
      paragraph("原始筆記記錄以下文獻數據：1990 年研究中，72% 的牙醫師曾有頸部、肩部疼痛或頭痛；2018 年西方國家牙科專業人員研究中，頸痛為 58.5%、下背痛為 56.4%、肩痛為 43.1%、上背痛為 41.1%。這些是引用的研究數據，並非本專案的實驗結果。"),
      source("筆記所列的文獻來源", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9910811/"),
      paragraph("筆記亦提到：頸部前屈 20° 可能進入高風險範圍，而牙醫工作時頭部傾角可達 38°–62.5°。同時量測角度與姿勢暴露時間，可能有助於在疼痛發生前辨識風險；臨床產品採用前仍需驗證門檻。"),
      paragraph("原文列出〈Postural Risks in Dental Practice: An Assessment of Musculoskeletal Health〉（Sensors，2024），但附上的網址來自另一出版商；文獻名稱與連結是否對應，仍待確認。"),
      source("筆記提供的姿勢研究連結", "https://www.tandfonline.com/doi/abs/10.1080/00140139.2021.1976847"),
    ] },
  },
  {
    id: "measurement-feedback",
    en: { title: "Measurement & non-disruptive feedback", blocks: [
      bullets("Use Acer Medical technology with video and a simple app or website to measure neck and shoulder inclination and time spent in each posture.", "Trigger alerts after sustained exposure rather than at every momentary deviation; determine acceptable buffer times with users.", "Offer a dashboard with angle and duration charts, risk warnings, post-session reviews, and practical adjustment suggestions.", "Let dentists choose unobtrusive reminders: gentle vibration, sound, a light, phone notifications, or statistics only. Explore custom alert sounds.", "Keep setup and visual feedback simple. Consider camera position, real-time responsiveness, and whether monitoring outside work would add value.", "Potential additions: discomfort by body area, examples of appropriate posture, and posture-specific stretching suggestions. These require appropriate clinical review."),
    ] },
    zh: { title: "量測方式與不干擾的回饋", blocks: [
      bullets("運用 Acer Medical 技術，以影片結合簡易 app 或網站，量測肩頸傾斜角度與各姿勢的持續時間。", "持續暴露超過一段時間再提醒，而非每次短暫偏離就警示；可接受的緩衝時間需與使用者確認。", "以儀表板呈現角度、時長、風險警示與下診後的姿勢回顧，並提供適當調整建議。", "讓牙醫師選擇不干擾工作的提醒方式：輕微震動、提示音、亮燈、手機通知，或純統計；亦可探索客製化鈴聲。", "設定流程與視覺回饋應簡單方便，並考量攝影機位置、即時性，以及非工作時段監測是否有價值。", "可探索的功能：不同部位痠痛統計、正確姿勢示例，以及針對姿勢問題的伸展建議；相關內容需經適當臨床審查。"),
    ] },
  },
  {
    id: "customers-business-model",
    en: { title: "Customers & proposed business model", blocks: [
      bullets("Clinic owners: position monitoring as a staff-health benefit and a better working environment that may support recruitment, wellbeing, and productivity. Test these benefits rather than assuming them.", "Explore monitoring dental assistants as well, including wearable integration with uniforms; investigate whether this could support retention.", "Dental schools: consider industry–academic partnerships, preventive training, and opportunities for greater manufacturer visibility. Funding is an open issue.", "Proposed model: a free trial followed by a subscription, with basic and expanded features such as reports and stretching guidance. Validate willingness to pay and value for money.", "Identify the actual purchaser. Individual use may be hard to sustain; clinic-based monitoring could offer a more consistent setting.", "Explore clinic-level group comparisons to assess whether the system improves neck and shoulder outcomes."),
    ] },
    zh: { title: "商業對象與營運模式提案", blocks: [
      bullets("診所老闆：以員工健康福利與更好的工作環境切入，探索對招募、健康與產能的幫助；這些效益需驗證，不能視為已證實。", "可探索同時監測牙助，包括與制服整合的穿戴方式，並研究是否有助於降低流動率。", "牙醫學校：考慮產學合作、預防醫學訓練，以及提升廠商知名度的機會；合作資金仍是待解決問題。", "提議先免費試用，再採訂閱制，區分基礎與進階功能，例如報告與伸展建議；需確認付費意願與性價比。", "釐清真正的買單者。個人使用可能難以持續，診所場域可能更適合長期監測。", "探索以診所群體進行對比，評估系統是否能改善肩頸問題。"),
    ] },
  },
  {
    id: "market-entry",
    en: { title: "Market entry & academic partnerships", blocks: [
      bullets("Start with dental students through preventive medicine: place the system beside clinical practice stations and explore including posture assessment in readiness-for-clinic evaluations.", "Help students build better habits early and become familiar with the system. The notes mention growing awareness through dental loupes.", "Explore whether academic partnerships could contribute data to Acer Medical research, subject to consent and appropriate data governance.", "Reach clinicians through dental-material exhibitions, implant courses, free trials, chain clinics, and alumni or school networks.", "At exhibitions, keep the introduction concise and invite questions. Build manufacturer–clinic connections; Casper is noted as a possible bridge.", "Clarify branding, the solution’s practical value, and how to reach both individual dentists and institutional buyers."),
    ] },
    zh: { title: "市場切入與產學合作", blocks: [
      bullets("以預防醫學從牙醫學生切入：在臨床練習站旁設置系統，探索將姿勢評量納入進入臨床前的測驗。", "協助學生提早養成習慣並熟悉系統；筆記提到學生使用放大鏡（loupes）後，對姿勢已有更多意識。", "探索產學合作是否可為 Acer Medical 研究累積資料，前提是取得同意並建立適當資料治理。", "透過牙材展、植體課程、免費試用、連鎖診所，以及學校學長姐與校友網絡接觸臨床使用者。", "展場介紹應簡短，讓對方主動提問；建立廠商與診所的橋樑，筆記提到 Casper 作為可能的連結。", "釐清品牌辨識度、解決方案的實際價值，以及如何接觸個人牙醫師與機構買方。"),
    ] },
  },
  {
    id: "manufacturer-discussion",
    en: { title: "Manufacturer discussion & open questions", blocks: [
      bullets("Is the offering software as a medical device (SaMD), a camera partnership, or a combined solution? Can a single camera or phone app support the intended use?", "Clarify Fujitsu’s recognition technology, setup requirements, real-time performance, and available customisation.", "The discussion notes describe a shift from a one-time purchase to subscriptions with an aggregation dashboard. Confirm the current commercial terms.", "Ask whether dental clinics have already been approached. The notes describe earlier interest in ophthalmologists, ongoing experimental data, and a 2026 paper; these remain discussion reports rather than verified milestones.", "Explore hospital and long-term-care settings, cross-sector collaborations, commercialisation readiness, and the customer’s actual pain point.", "Pain is not yet quantified in the discussion notes. Establish meaningful outcome measures, the paying customer, and whether the value justifies the cost."),
    ] },
    zh: { title: "廠商討論與待確認事項", blocks: [
      bullets("產品定位是醫療器材軟體（SaMD）、攝影機合作，還是整合方案？一台攝影機或手機 app 能否支援預期用途？", "確認富士的辨識技術、設定需求、即時表現，以及可客製化的範圍。", "討論筆記提到由買斷轉為訂閱，並提供後台統整；目前實際商業條件仍需確認。", "詢問是否已接觸牙醫診所。筆記提到先前關注眼科醫師、實驗資料仍在進行，以及 2026 年論文；這些是討論紀錄，並非已驗證的專案里程碑。", "探索醫院、長照機構、跨界合作、商品化成熟度，以及使用者真正的痛點。", "討論中尚未量化疼痛，需建立有意義的成效指標、釐清買方，並確認價值是否足以支持價格。"),
    ] },
  },
  {
    id: "dentist-interviews",
    en: { title: "Dentist interviews & survey plan", blocks: [
      bullets("Interview dentists in clinics and hospitals about setup, convenience, time costs, and their current ways of managing discomfort.", "Ask how long they look down during treatment, whether they accept a buffer before alerts, and whether real-time feedback is necessary.", "Compare preferred detection tools and reminders: subtle back vibration, sound, phone notification, and other non-disruptive options.", "Ask whether neck or shoulder discomfort has led to fewer sessions or a change of clinic, and whether a monitoring device would be welcome.", "The source includes an anecdote of a reduction from 17 sessions to 5 and an unexplained figure of 58 labelled “average lifespan.” These are unverified interview prompts, not evidence; clarify the meaning and source before use.", "Collect direct quotations and specific clinic-level observations, then test the proposed features and business model with those users."),
    ] },
    zh: { title: "牙醫師訪談與市調計畫", blocks: [
      bullets("訪談診所與醫院牙醫師，了解設定流程、便利性、時間成本，以及目前處理痠痛的方法。", "詢問看診低頭的確切時長、能否接受提醒前的緩衝時間，以及是否需要即時回饋。", "比較偏好的偵測工具與提醒方式：背部輕微震動、提示音、手機通知，以及其他不干擾看診的方式。", "詢問肩頸不適是否曾造成減診或換診所，以及是否願意使用監測裝置。", "原文記錄從 17 診減為 5 診的個案說法，另有標記為「平均壽命：58」但未說明的數字。這些僅為待查證的訪談線索，不能作為證據；使用前需釐清意義與來源。", "蒐集有力的直接引言與具體診所觀察，再與使用者驗證功能與商業模式。"),
    ] },
  },
  {
    id: "pitch-outline",
    en: { title: "Pitch structure & next steps", blocks: [
      bullets("Presentation plan: Ji (紀) handles the opening and closing; the technical presentation owner remains unspecified. Include the operating model and target customers.", "Opening: acknowledge unavoidable clinical postures, explain why exposure duration matters, and support the problem with literature and interviews.", "Middle: show what AI measures, how visual feedback works, and how reminders avoid interrupting care; then explain who pays and how to reach them.", "Closing: propose student-first adoption, academic partnerships, clinic trials, and a sustainable subscription model.", "Next steps: verify references and claims, interview users, confirm manufacturer capabilities and pricing, and evaluate the proposed benefits in a pilot."),
    ] },
    zh: { title: "簡報架構與後續工作", blocks: [
      bullets("簡報分工：紀負責開場與收尾；技術部分的負責人尚未列明。簡報需涵蓋營運模式與商業對象。", "開場：承認臨床中無可避免的姿勢需求，說明持續時間的重要性，並以文獻與訪談支持問題。", "中段：展示 AI 量測項目、視覺回饋與不干擾看診的提醒方式，再說明誰會買單，以及如何接觸對象。", "收尾：提出從學生切入、產學合作、診所試用與可持續訂閱制的路徑。", "後續工作：核對文獻與主張、訪談使用者、確認廠商能力與定價，並以試點評估提議的效益。"),
    ] },
  },
];

export const dentsteinNotebook: BilingualNotebook = {
  en: {
    title: "Clinical development notebook",
    intro: "Working notes on dental ergonomics, product design, and market entry. Proposed features, interview prompts, and discussion reports are distinguished from established project outcomes.",
    sections: entries.map(({ id, en }) => ({ id, ...en })),
  },
  "zh-TW": {
    title: "臨床開發筆記",
    intro: "牙科人體工學、產品設計與市場切入的工作筆記。提案功能、訪談問題與討論紀錄均與已完成的專案成果區分呈現。",
    sections: entries.map(({ id, zh }) => ({ id, ...zh })),
  },
};