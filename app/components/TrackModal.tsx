import { DocumentData } from "firebase/firestore";
import Image from "next/image";
import React from "react";
import { FaCheck } from "react-icons/fa";
import Modal from "./custom/Modal";
import Text from "./custom/Text";

type modalTypes = {
  openModal: boolean;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  packageInfo: DocumentData;
};

const trackImg = [
  {
    status: "registered",
    label: "Registered",
    imgSrc: "/imgs/delivery-man.png",
  },
  { status: "departed", label: "Departed", imgSrc: "/imgs/airplane.png" },
  {
    status: "dispatched",
    label: "Dispatched",
    imgSrc: "/imgs/fast-delivery.png",
  },
  { status: "delivered", label: "Delivered", imgSrc: "/imgs/deliver.png" },
];
function TrackModal({ openModal, setOpenModal, packageInfo }: modalTypes) {
  const sections = [
    {
      title: "Sender",
      fields: [
        { label: "Firstname", value: packageInfo?.senderFirstname },
        { label: "Lastname", value: packageInfo?.senderLastname },
        { label: "Email", value: packageInfo?.senderEmail },
        { label: "Address", value: packageInfo?.senderAddress },
      ],
    },
    {
      title: "Receiver",
      fields: [
        { label: "Firstname", value: packageInfo?.receiverFirstname },
        { label: "Lastname", value: packageInfo?.receiverLastname },
        { label: "Email", value: packageInfo?.receiverEmail },
        { label: "Address", value: packageInfo?.receiverAddress },
      ],
    },
    {
      title: "Package Data",
      fields: [
        { label: "Package Type", value: packageInfo?.packageType },
        { label: "Tracking Id", value: packageInfo?.trackingId },
        { label: "Weight", value: packageInfo?.packageWeight },
        { label: "Charges", value: packageInfo?.charges },
      ],
    },
    {
      title: "Tracking",
      fields: [
        { label: "Current Location", value: packageInfo?.currentLocation },
        { label: "Final Destination", value: packageInfo?.finalDestination },
        { label: "Registered Date", value: packageInfo?.registeredDate },
        {
          label: "Expected Delivery",
          value: packageInfo?.expectedDeliveryDate,
        },
      ],
    },
  ];

  const summaryCards = [
    { label: "Tracking ID", value: packageInfo?.trackingId ?? "—" },
    { label: "Status", value: packageInfo?.status ?? "Pending" },
    { label: "Weight", value: packageInfo?.packageWeight ?? "—" },
    {
      label: "ETA",
      value: packageInfo?.expectedDeliveryDate ?? "Calculating...",
    },
  ];

  const currentStatusIndex = Math.max(
    trackImg.findIndex((item) => item.status === packageInfo?.status),
    0
  );

  return (
    <Modal
      title="Package Informations"
      classes={{
        modalWrapperClassName: "!w-[95%]",
        headerClassName: { containerClassName: "!py-3 !px-4" },
        modalContentClassName: "mx-0 !p-0 lg:!mx-4",
      }}
      open={openModal}
      onClose={() => setOpenModal(false)}
    >
      <div className="mt-4 max-h-[calc(100vh-180px)] overflow-y-auto rounded-[32px] border border-white/5 bg-gradient-to-br from-black via-neutral-950 to-neutral-900 p-6 shadow-2xl shadow-black/50 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {summaryCards.map((card) => (
            <div
              key={card.label}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-md shadow-black/20 backdrop-blur"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-light-color/60">
                {card.label}
              </p>
              <p className="mt-2 text-lg font-semibold text-light-color">
                {card.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="space-y-5">
            {sections.map((section) => (
              <div
                key={section.title}
                className="rounded-3xl border border-white/5 bg-neutral-900/80 p-5 shadow-lg shadow-black/40 backdrop-blur"
              >
                <Text className="!text-light-color !text-lg font-semibold">
                  {section.title}
                </Text>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {section.fields.map((field) => (
                    <div
                      key={field.label}
                      className="space-y-1 rounded-2xl bg-white/5 p-3"
                    >
                      <p className="text-xs uppercase tracking-wide text-light-color/60">
                        {field.label}
                      </p>
                      <p className="text-base font-medium text-light-color">
                        {field.value ?? "—"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-primary-color/90 px-6 pb-8 pt-6 text-light-color">
            <div className="pointer-events-none absolute inset-0 opacity-20">
              <div className="absolute -left-16 top-0 size-32 rounded-full bg-white/20 blur-3xl" />
              <div className="absolute bottom-0 left-1/2 size-48 -translate-x-1/2 rounded-full bg-light-color/20 blur-3xl" />
            </div>
            <Text className="relative z-10 !text-light-color !text-lg font-semibold">
              Live Journey
            </Text>
            <p className="relative z-10 mt-1 text-sm text-light-color/80">
              Visual timeline of your parcel as it moves between checkpoints.
            </p>

            <div className="relative z-10 mt-6">
              <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-light-color/80 via-light-color/40 to-light-color/10" />
              <div className="space-y-6">
                {trackImg.map((item, index) => {
                  const isActive = index === currentStatusIndex;
                  const isCompleted = index < currentStatusIndex;

                  return (
                    <div key={item.status} className="relative flex gap-4">
                      <div className="relative flex flex-col items-center">
                        <div
                          className={`flex size-8 items-center justify-center rounded-full border-2 ${
                            isActive || isCompleted
                              ? "border-light-color bg-light-color text-primary-color"
                              : "border-light-color/40 bg-transparent text-light-color/60"
                          }`}
                        >
                          {isCompleted ? (
                            <FaCheck size={14} />
                          ) : (
                            <span className="text-[11px] font-semibold">
                              {index + 1}
                            </span>
                          )}
                        </div>
                        {index !== trackImg.length - 1 && (
                          <span className="mt-1 h-10 w-[2px] bg-light-color/30" />
                        )}
                      </div>

                      <div className="flex-1 rounded-2xl bg-white/10 p-4 backdrop-blur">
                        <div className="flex items-center justify-between">
                          <p className="text-sm uppercase tracking-widest text-light-color/70">
                            {item.label}
                          </p>
                          {isActive && (
                            <span className="rounded-full bg-light-color px-3 py-1 text-xs font-semibold text-primary-color">
                              In Progress
                            </span>
                          )}
                        </div>
                        <div className="mt-3 flex items-center gap-4">
                          <Image
                            width={56}
                            height={56}
                            src={item.imgSrc}
                            alt={item.label.toLowerCase()}
                            className="rounded-2xl bg-white/20 p-2"
                          />
                          <div>
                            <p className="text-sm text-light-color/70">
                              Updated location
                            </p>
                            <p className="text-base font-semibold text-light-color">
                              {isActive
                                ? packageInfo?.currentLocation ?? "Processing"
                                : "Awaiting scan"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default TrackModal;
