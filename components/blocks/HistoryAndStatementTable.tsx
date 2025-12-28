"use client";
import React, { useState } from "react";
import CustomSelect, { SelectOption } from "@/components/dynamic/CustomSelect";
import { ChevronRight, Download, EllipsisVertical } from "lucide-react";
import Image from "next/image";
import iconDocumentDown from "@/assets/images/icons/icn_document_down_p.png";
import icnCardPay from "@/assets/images/icons/icn_card_pay.png";
import icnDocumentDownLg from "@/assets/images/icons/icn_document_down_lg.png";

const HistoryAndStatementTable: React.FC = () => {
  const historyOptions: SelectOption[] = [
    { value: "acone", label: "Business Current Account **** 6098" },
    { value: "actwo", label: "Business Current Account **** 6099" },
    { value: "acthree", label: "Business Current Account **** 6010" },
  ];
  
  const statementOptions: SelectOption[] = [
    { value: "stmt1", label: "Savings Account **** 1234" },
    { value: "stmt2", label: "Cheque Account **** 5678" },
    { value: "stmt3", label: "Investment Account **** 9012" },
  ];
  
  const [historyAccount, setHistoryAccount] = useState<SelectOption>(historyOptions[0]);
  const [statementAccount, setStatementAccount] = useState<SelectOption>(statementOptions[0]);
  const [hasHistoryData] = useState<boolean>(false); // Set to true when data is available
  const [hasStatementData] = useState<boolean>(false); // Set to true when data is available
  
  return (
    <div className="w-full flex flex-col md:flex-row gap-6 items-start">
      {/* Transaction History */}
      <div className="w-full md:w-2/3">
        <h4 className="text-base sm:text-lg font-medium text-neutral-900 mb-6">
          Transaction History
        </h4>
        <div className="rounded-xl border border-neutral-300 p-4 bg-white">
          <CustomSelect
            options={historyOptions}
            value={historyAccount}
            onChange={(newValue) => newValue && setHistoryAccount(newValue)}
            transparentMenu={true}
            className="mb-3"
          />
          
          {!hasHistoryData ? (
            <>
              {/* Desktop Table */}
              <div className="hidden md:block max-w-full overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr>
                      <th className="text-xs font-medium text-secondary px-1 py-4">
                        <span>Date</span>
                      </th>
                      <th className="text-xs font-medium text-secondary px-1 py-4">
                        <span>Description</span>
                      </th>
                      <th className="text-xs font-medium text-secondary px-1 py-4">
                        <span>Amount</span>
                      </th>
                      <th>&nbsp;</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-neutral-200">
                      <td className="text-sm font-normal text-neutral-950 px-1 py-4">
                        <span>1 Nov 2023</span>
                      </td>
                      <td className="text-sm font-normal text-neutral-950 px-1 py-4">
                        <span>Vehicle Insurance_HondaJazz 2020</span>
                      </td>
                      <td className="text-sm font-normal text-red-500 px-1 py-4">
                        <span>– R 100 000.00</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="text-secondary p-1 hover:bg-gray-100 rounded-full transition-colors"
                        >
                          <EllipsisVertical width={16} height={16} />
                        </button>
                      </td>
                    </tr>
                    <tr className="border-b border-neutral-200">
                      <td className="text-sm font-normal text-neutral-950 px-1 py-4">
                        <span>1 Nov 2023</span>
                      </td>
                      <td className="text-sm font-normal text-neutral-950 px-1 py-4">
                        <span>Vehicle Insurance_HondaJazz 2020</span>
                      </td>
                      <td className="text-sm font-normal text-neutral-950 px-1 py-4">
                        <span>– R 100 000.00</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="text-secondary p-1 hover:bg-gray-100 rounded-full transition-colors"
                        >
                          <EllipsisVertical width={16} height={16} />
                        </button>
                      </td>
                    </tr>
                    <tr className="border-b border-neutral-200">
                      <td className="text-sm font-normal text-neutral-950 px-1 py-4">
                        <span>1 Nov 2023</span>
                      </td>
                      <td className="text-sm font-normal text-neutral-950 px-1 py-4">
                        <span>Vehicle Insurance_HondaJazz 2020</span>
                      </td>
                      <td className="text-sm font-normal text-neutral-950 px-1 py-4">
                        <span>– R 100 000.00</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="text-secondary p-1 hover:bg-gray-100 rounded-full transition-colors"
                        >
                          <EllipsisVertical width={16} height={16} />
                        </button>
                      </td>
                    </tr>
                    <tr className="border-b border-neutral-200">
                      <td className="text-sm font-normal text-neutral-950 px-1 py-4">
                        <span>1 Nov 2023</span>
                      </td>
                      <td className="text-sm font-normal text-neutral-950 px-1 py-4">
                        <span>Vehicle Insurance_HondaJazz 2020</span>
                      </td>
                      <td className="text-sm font-normal text-red-500 px-1 py-4">
                        <span>– R 100 000.00</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="text-secondary p-1 hover:bg-gray-100 rounded-full transition-colors"
                        >
                          <EllipsisVertical width={16} height={16} />
                        </button>
                      </td>
                    </tr>
                    <tr className="border-b border-neutral-200">
                      <td className="text-sm font-normal text-neutral-950 px-1 py-4">
                        <span>1 Nov 2023</span>
                      </td>
                      <td className="text-sm font-normal text-neutral-950 px-1 py-4">
                        <span>Vehicle Insurance_HondaJazz 2020</span>
                      </td>
                      <td className="text-sm font-normal text-red-500 px-1 py-4">
                        <span>– R 100 000.00</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="text-secondary p-1 hover:bg-gray-100 rounded-full transition-colors"
                        >
                          <EllipsisVertical width={16} height={16} />
                        </button>
                      </td>
                    </tr>
                    <tr className="border-b border-neutral-200">
                      <td className="text-sm font-normal text-neutral-950 px-1 py-4">
                        <span>1 Nov 2023</span>
                      </td>
                      <td className="text-sm font-normal text-neutral-950 px-1 py-4">
                        <span>Vehicle Insurance_HondaJazz 2020</span>
                      </td>
                      <td className="text-sm font-normal text-red-500 px-1 py-4">
                        <span>– R 100 000.00</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="text-secondary p-1 hover:bg-gray-100 rounded-full transition-colors"
                        >
                          <EllipsisVertical width={16} height={16} />
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="md:hidden space-y-3">
                <div className="border border-neutral-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-xs text-secondary mb-1">1 Nov 2023</p>
                      <p className="text-sm font-medium text-secondary">Vehicle Insurance_HondaJazz 2020</p>
                    </div>
                    <button
                      type="button"
                      className="text-secondary p-1 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
                    >
                      <EllipsisVertical width={16} height={16} />
                    </button>
                  </div>
                  <p className="text-sm font-medium text-right text-red-500">– R 100 000.00</p>
                </div>
                <div className="border border-neutral-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-xs text-secondary mb-1">2 Nov 2023</p>
                      <p className="text-sm font-medium text-secondary">Monthly Subscription Service</p>
                    </div>
                    <button
                      type="button"
                      className="text-secondary p-1 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
                    >
                      <EllipsisVertical width={16} height={16} />
                    </button>
                  </div>
                  <p className="text-sm font-medium text-right text-neutral-950">– R 599.00</p>
                </div>
                <div className="border border-neutral-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-xs text-secondary mb-1">2 Nov 2023</p>
                      <p className="text-sm font-medium text-secondary">Monthly Subscription Service</p>
                    </div>
                    <button
                      type="button"
                      className="text-secondary p-1 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
                    >
                      <EllipsisVertical width={16} height={16} />
                    </button>
                  </div>
                  <p className="text-sm font-medium text-right text-neutral-950">– R 599.00</p>
                </div>
                <div className="border border-neutral-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-xs text-secondary mb-1">2 Nov 2023</p>
                      <p className="text-sm font-medium text-secondary">Monthly Subscription Service</p>
                    </div>
                    <button
                      type="button"
                      className="text-secondary p-1 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
                    >
                      <EllipsisVertical width={16} height={16} />
                    </button>
                  </div>
                  <p className="text-sm font-medium text-right text-neutral-950">– R 599.00</p>
                </div>
                <div className="border border-neutral-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-xs text-secondary mb-1">2 Nov 2023</p>
                      <p className="text-sm font-medium text-secondary">Monthly Subscription Service</p>
                    </div>
                    <button
                      type="button"
                      className="text-secondary p-1 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
                    >
                      <EllipsisVertical width={16} height={16} />
                    </button>
                  </div>
                  <p className="text-sm font-medium text-right text-neutral-950">– R 599.00</p>
                </div>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-primary text-sm font-medium uppercase mt-4"
              >
                <span className="leading-none">View All</span>
                <ChevronRight className="w-6 h-6 -mt-[1px]" />
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <Image
                src={icnCardPay}
                alt="No transactions"
                width={64}
                height={64}
                className="mb-4"
              />
              <h3 className="text-lg font-medium text-secondary mb-2">
                Transaction history unavailable
              </h3>
              <p className="text-sm text-secondary text-center">
                We&apos;re currently unable to load the transactions for this account
              </p>
            </div>
          )}
        </div>
      </div>
      {/* Statements */}
      <div className="w-full md:w-1/3">
        <h4 className="text-base sm:text-lg font-medium text-neutral-900 mb-6">Statements</h4>
        <div className="rounded-xl border border-neutral-300 p-4 bg-white">
          <CustomSelect
            options={statementOptions}
            value={statementAccount}
            onChange={(newValue) => newValue && setStatementAccount(newValue)}
            transparentMenu={true}
            className="mb-3"
          />
          
          {!hasStatementData ? (
            <>
              <div className="flex items-end justify-between gap-4 py-2.5 border-b border-neutral-200">
                <div>
                  <div className="flex gap-2 items-center text-xs text-secondary mb-2">
                    <Image
                      src={iconDocumentDown}
                      alt="Statement Sample"
                      width={12}
                      height={14}
                    />
                    <span>1 Jun 2024</span>
                  </div>
                  <p className="text-sm text-neutral-900">
                    Monthly formal statement Official bank statement
                  </p>
                </div>
                <button type="button" className="text-primary p-1">
                  <Download width={20} height={20} strokeWidth={1.5} />
                </button>
              </div>
              <div className="flex items-end justify-between gap-4 py-2.5 border-b border-neutral-200">
                <div>
                  <div className="flex gap-2 items-center text-xs text-secondary mb-2">
                    <Image
                      src={iconDocumentDown}
                      alt="Statement Sample"
                      width={12}
                      height={14}
                    />
                    <span>1 Jun 2024</span>
                  </div>
                  <p className="text-sm text-neutral-900">
                    Monthly formal statement Official bank statement
                  </p>
                </div>
                <button type="button" className="text-primary p-1">
                  <Download width={20} height={20} strokeWidth={1.5} />
                </button>
              </div>
              <div className="flex items-end justify-between gap-4 py-2.5 border-b border-neutral-200">
                <div>
                  <div className="flex gap-2 items-center text-xs text-secondary mb-2">
                    <Image
                      src={iconDocumentDown}
                      alt="Statement Sample"
                      width={12}
                      height={14}
                    />
                    <span>1 Jun 2024</span>
                  </div>
                  <p className="text-sm text-neutral-900">
                    Monthly formal statement Official bank statement
                  </p>
                </div>
                <button type="button" className="text-primary p-1">
                  <Download width={20} height={20} strokeWidth={1.5} />
                </button>
              </div>
              <div className="flex items-end justify-between gap-4 py-2.5 border-b border-neutral-200">
                <div>
                  <div className="flex gap-2 items-center text-xs text-secondary mb-2">
                    <Image
                      src={iconDocumentDown}
                      alt="Statement Sample"
                      width={12}
                      height={14}
                    />
                    <span>1 Jun 2024</span>
                  </div>
                  <p className="text-sm text-neutral-900">
                    Monthly formal statement Official bank statement
                  </p>
                </div>
                <button type="button" className="text-primary p-1">
                  <Download width={20} height={20} strokeWidth={1.5} />
                </button>
              </div>

              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-primary text-sm font-medium uppercase mt-4"
              >
                <span className="leading-none">View All</span>
                <ChevronRight className="w-6 h-6 -mt-[1px]" />
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <Image
                src={icnDocumentDownLg}
                alt="No statements"
                width={64}
                height={64}
                className="mb-4"
              />
              <h3 className="text-lg font-medium text-secondary mb-2">
                Statement list unavailable
              </h3>
              <p className="text-sm text-secondary text-center">
                We&apos;re currently unable to load your list of statements
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryAndStatementTable;
