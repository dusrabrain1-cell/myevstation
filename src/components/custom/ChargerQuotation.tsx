"use client";

import Image from "next/image";
import { Bike, Building2, CarFront, Wrench } from "lucide-react";
import { whatsappHref } from "@/lib/constants";

const groups = [
  { title: "Smart sockets & light charging", rows: [
    ["Lite 3.3 kW charging socket", "1 domestic 3-pin socket", "₹4,999", "1 year"],
    ["Pro 3.3 kW charging socket (without 4G)", "1 domestic 3-pin socket", "₹5,499", "1 year"],
    ["Pro 3.3 kW charging socket (with 4G)", "1 domestic 3-pin socket", "₹7,499", "1 year"],
  ]},
  { title: "Blaze DC chargers for 2- & 3-wheelers", rows: [
    ["3 kW Blaze DC fast charger", "Single gun · Type 6 / Type 7", "₹75,999", "2 years"],
    ["3 kW Blaze DC fast charger", "Dual gun · Type 6 / Type 7", "₹86,999", "2 years"],
    ["6 kW Blaze DC fast charger", "Single gun · Type 6 / Type 7", "₹1,39,999", "2 years"],
    ["10 kW Blaze DC fast charger", "Single gun · Type 6 / Type 7", "₹1,79,999", "2 years"],
  ]},
  { title: "AC chargers for cars", rows: [
    ["7.4 kW AC charger", "Single Type 2 gun · without 4G", "₹24,999", "2 years"],
    ["7.4 kW AC charger", "Single Type 2 gun · with 4G", "₹26,999", "2 years"],
    ["11 kW AC charger", "Single Type 2 gun · without 4G", "₹34,999", "2 years"],
    ["11 kW AC charger", "Single Type 2 gun · with 4G", "₹36,999", "2 years"],
    ["22 kW AC charger", "Single 11 kW Type 2 gun · without 4G", "₹34,999", "2 years"],
    ["22 kW AC charger", "Single 11 kW Type 2 gun · with 4G", "₹36,999", "2 years"],
  ]},
  { title: "DC chargers for cars, buses & fleets", rows: [
    ["30 kW DC charger", "Single gun", "₹3,69,999", "2 years"],
    ["60 kW DC charger", "Dual guns", "₹6,39,999", "2 years"],
    ["120 kW DC charger", "Dual guns · true dynamic load sharing", "₹8,89,999", "2 years"],
    ["180 kW DC charger", "Dual guns · true dynamic load sharing", "₹12,49,999", "2 years"],
    ["240 kW DC charger", "Dual guns · true dynamic load sharing", "₹13,99,999", "2 years"],
  ]},
];

const cmsSubscriptions = [
  ["Smart socket", "₹4,250 / year"],
  ["Blaze AC charger", "₹12,500 / year"],
  ["DC charger", "₹20,000 / year"],
];

const maintenanceRows = [["Smart sockets","1","₹1,299","₹1,599"],["Blaze AC 7 kW","2","₹1,999","₹2,999"],["Blaze AC 11/22 kW","2","₹1,999","₹4,999"],["Blaze DC 3/6/10 kW","2","₹3,999","₹6,999"],["Lightning DC 30 kW","2","₹8,999","₹16,999"],["Lightning DC 60 kW","2","₹8,999","₹28,999"],["Lightning DC 120 kW","2","₹8,999","₹52,999"],["Lightning DC 180/240 kW","2","₹8,999","₹84,999"]];

function Table({ headers, rows, minWidth = "680px" }: { headers: string[]; rows: string[][]; minWidth?: string }) {
  const priceColumn = headers.findIndex((h) => /price|charge|cost|fee/i.test(h));
  return <div className="overflow-x-auto rounded-b-xl"><table className="w-full table-auto text-left text-sm" style={{ minWidth }}><thead className="bg-[#edf4f1] text-[#43564b]"><tr>{headers.map((h, i) => <th key={h} className={`px-4 py-3.5 font-extrabold leading-5 ${i === priceColumn ? "text-right" : ""} ${/warranty|duration/i.test(h) ? "text-center" : ""}`}>{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={r.join("|")} className={`border-t border-[#edf1ed] ${i % 2 ? "bg-[#f8faf8]" : "bg-white"} hover:bg-[#f0f7f2]`}>{r.map((cell, j) => <td key={j} className={`px-4 py-3.5 align-top leading-6 ${j === 0 ? "font-semibold text-[#26382e]" : "text-[#5b685f]"} ${j === priceColumn ? "whitespace-nowrap text-right font-extrabold tabular-nums text-[#08764f]" : ""} ${/warranty|duration/i.test(headers[j] ?? "") ? "text-center" : ""}`}>{cell}</td>)}</tr>)}</tbody></table></div>;
}

export default function ChargerQuotation({ audience = "land" }: { audience?: "land" | "society" }) {
  return <section id="charger-prices" className="bg-[#f7f9f6] py-14 sm:py-20 text-[#17212b]">
    <div className="mx-auto max-w-7xl px-5">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#d96a1b]">Charger quotation & service costs</p>
        <h2 className="mt-3 text-3xl font-black sm:text-5xl">Equipment prices, gun count and service charges</h2>
        <p className="mt-4 leading-7 text-[#647067]">A clear, itemised comparison of equipment price, connector (gun) count, warranty, CMS options and maintenance. Equipment MRPs include 5% GST. AMC and CMC are annual charges after the stated warranty period; choose one service plan, not both.</p>
        <div className="mt-5 grid gap-3 text-left sm:grid-cols-3">
          <div className="rounded-xl border border-[#dfe7df] bg-white p-4"><p className="text-xs font-bold uppercase tracking-wide text-[#647067]">01 · Equipment</p><p className="mt-1 font-extrabold text-[#17212b]">Price + connector count</p></div>
          <div className="rounded-xl border border-[#dfe7df] bg-white p-4"><p className="text-xs font-bold uppercase tracking-wide text-[#647067]">02 · CMS plans</p><p className="mt-1 font-extrabold text-[#17212b]">Annual subscription options</p></div>
          <div className="rounded-xl border border-[#dfe7df] bg-white p-4"><p className="text-xs font-bold uppercase tracking-wide text-[#647067]">03 · Other fees</p><p className="mt-1 font-extrabold text-[#17212b]">CMS + installation + service terms</p></div>
        </div>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <article className="overflow-hidden rounded-2xl border border-[#e1e8e0] bg-white"><Image src="/ev-2w-3w-dc.png" alt="DC charging for two-wheelers and three-wheelers" width={1200} height={800} sizes="(max-width: 768px) 100vw, 33vw" className="h-40 w-full object-cover" /><div className="p-5"><Bike size={25} className="text-[#0b7652]"/><h3 className="mt-2 font-extrabold">2- & 3-wheelers</h3><p className="mt-1 text-sm text-[#667168]">Sockets and compact DC options.</p></div></article>
        <article className="overflow-hidden rounded-2xl border border-[#e1e8e0] bg-white"><Image src="/ev-with-land.jpg" alt="EV charging station for cars" width={1200} height={800} sizes="(max-width: 768px) 100vw, 33vw" className="h-40 w-full object-cover" /><div className="p-5"><CarFront size={25} className="text-[#0b7652]"/><h3 className="mt-2 font-extrabold">Cars</h3><p className="mt-1 text-sm text-[#667168]">AC charging and higher-power DC.</p></div></article>
        <article className="overflow-hidden rounded-2xl border border-[#e1e8e0] bg-white"><Image src="/ev-bus-fleet-dc.png" alt="Commercial fleet DC fast charging" width={1200} height={800} sizes="(max-width: 768px) 100vw, 33vw" className="h-40 w-full object-cover" /><div className="p-5"><Building2 size={25} className="text-[#0b7652]"/><h3 className="mt-2 font-extrabold">Buses & fleets</h3><p className="mt-1 text-sm text-[#667168]">Higher-power DC for suitable sites.</p></div></article>
      </div>
      {groups.map((g, index) => <article key={g.title} className="mt-6 overflow-hidden rounded-2xl border border-[#dfe7df] bg-white shadow-sm"><div className="flex flex-wrap items-center gap-3 bg-[#123b4b] px-5 py-4 text-white"><span className="rounded-md bg-white/15 px-2 py-1 text-xs font-black tabular-nums">{String(index + 1).padStart(2, "0")}</span><h3 className="font-extrabold">{g.title}</h3></div><Table headers={["Charger / power", "Connector / gun count", "Quoted equipment price (incl. 5% GST)", "Warranty"]} rows={g.rows} minWidth="760px"/></article>)}
      <article className="mt-8 overflow-hidden rounded-2xl border border-[#dfe7df] bg-white shadow-sm">
        <div className="flex items-center gap-3 bg-[#123b4b] px-5 py-4 text-white"><span className="rounded-md bg-white/15 px-2 py-1 text-xs font-black">05</span><Wrench size={19}/><h3 className="font-extrabold">CMS subscription options</h3></div>
        <p className="px-5 py-4 text-sm leading-6 text-[#647067]">The supplier lists two CMS commercial options: a standard 15% charge on every transaction, or an Enterprise plan with the annual subscription below plus an additional 2.5% charge on every transaction. Confirm the selected plan, fee basis and applicable taxes before ordering.</p>
        <Table headers={["CMS category", "Annual subscription"]} rows={cmsSubscriptions} minWidth="560px"/>
        <p className="px-5 pt-5 text-sm leading-6 text-[#647067]">Annual maintenance charges after warranty. AMC and CMC are alternative service plans and are not added together.</p><Table headers={["Hardware type", "Warranty (years)", "AMC / year", "CMC / year"]} rows={maintenanceRows} minWidth="720px"/><p className="px-5 py-4 text-xs leading-5 text-[#647067]">Annual charges apply per charger after warranty. Confirm coverage, applicable taxes, response times and exclusions with the supplier.</p>
      </article>
      <article className="mt-8 rounded-2xl border border-[#dfe7df] bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-3"><span className="rounded-md bg-[#123b4b] px-2 py-1 text-xs font-black text-white">06</span><h3 className="text-lg font-black">Installation, software and included-service terms</h3></div>
        <Table headers={["Item", "Supplied term", "What to confirm"]} rows={[
          ["Charging-management software (CMS)", "Standard: 15% per transaction; Enterprise: annual subscription (₹4,250 smart socket / ₹12,500 Blaze AC / ₹20,000 DC) + 2.5% per transaction", "Confirm selected plan, billing basis, GST and settlement cycle"],
          ["Standard installation", "Complimentary; one installation visit", "Confirm exact installation scope and travel limits"],
          ["Additional installation visits", "₹650 per visit", "Confirm applicable taxes and what counts as a visit"],
          ["Site survey / bill of quantities", "Complimentary (FOC)", "BOQ is provided during the site survey"],
          ["AMC / CMC", "Annual charges after warranty are listed above; choose one plan.", "Confirm coverage, applicable taxes, response times and exclusions."],
          ["Service / manpower charge", "No amount stated in supplied quotation", "Obtain a separate written amount, billing frequency, staffing/technician hours, number of visits, response time and taxes"],
          ["Electrical upgrades, civil work, shipping", "Not confirmed as included", "Obtain an itemised site-specific quote before ordering"],
          ["Commission-related taxes", "TDS and applicable taxes apply on commission", "Confirm statutory deductions and invoicing"],
        ]} minWidth="760px"/>
        <p className="mt-4 rounded-xl border border-[#f0d8c7] bg-[#fff8f2] p-4 text-sm leading-6 text-[#76543d]"><strong>Important:</strong> AMC and CMC are separate alternatives charged annually after warranty. The schedule above gives supplier-provided rates; confirm exact coverage, taxes, response times and exclusions in writing.</p>
      </article>
      <div className="mt-8 flex flex-wrap gap-3"><a href={audience === "society" ? whatsappHref("Hello MyEVStation, please share an itemised EV charging quotation for our society, including charger quantity, connector count, installation, CMS and service duration.") : whatsappHref("Hello MyEVStation, please share an itemised EV charging quotation for my site, including charger quantity, connector count, installation, CMS and service duration.")} data-cta-name="itemised_charger_quotation" data-cta-location={audience === "society" ? "society_charger_quotation" : "landowner_charger_quotation"} className="inline-flex items-center rounded-xl bg-[#0b5a42] px-5 py-3.5 font-extrabold text-white">Request itemised quotation</a><a href={audience === "society" ? "#enquire" : "/without-land#enquire"} className="inline-flex items-center rounded-xl border border-[#cdd8ce] px-5 py-3.5 font-bold text-[#304438]">{audience === "society" ? "Discuss society requirements" : "Ask about managed packages"}</a></div>
    </div>
  </section>;
}
