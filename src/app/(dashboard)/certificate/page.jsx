"use client";

import { useRef, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import CertificateGenerator from "@/components/ui/CertificateGenerator";

export default function CertificatePage() {
  const nameRef = useRef();
  const certRef = useRef();
  const fromRef = useRef();
  const toRef = useRef();

  const [data, setData] = useState(null);

  const generate = () => {
    setData({
      name: nameRef.current.value,
      certNo: certRef.current.value,
      fromDate: fromRef.current.value,
      toDate: toRef.current.value,
      sign1: null,
      sign2: null,
    });
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen space-y-6">
      {/* Form */}
      <div className="bg-white p-6 rounded-xl shadow max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        <input ref={nameRef} placeholder="Student Name" className="border p-2 rounded" />
        <input ref={certRef} placeholder="Certificate No" className="border p-2 rounded" />
        <input ref={fromRef} type="date" className="border p-2 rounded" />
        <input ref={toRef} type="date" className="border p-2 rounded" />

        <button
          onClick={generate}
          className="col-span-full bg-indigo-600 text-white py-2 rounded-lg"
        >
          Generate Certificate
        </button>
      </div>

      {/* Download */}
      {data && (
        <div className="text-center">
          <PDFDownloadLink
            document={<CertificateGenerator data={data} />}
            fileName={`${data.name}-certificate.pdf`}
            className="bg-green-600 text-white px-6 py-2 rounded-lg"
          >
            Download Certificate PDF
          </PDFDownloadLink>
        </div>
      )}
    </div>
  );
}
