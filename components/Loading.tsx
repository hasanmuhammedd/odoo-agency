"use client";

export default function Loading() {
  return (
    <div
      className="
        fixed
        inset-0
        bg-white
        flex
        items-center
        justify-center
        z-[100]
      "
    >

      <div
        className="
          text-4xl
          font-bold
          text-[#714B67]
          animate-pulse
        "
      >
        Odoo
      </div>

    </div>
  );
}