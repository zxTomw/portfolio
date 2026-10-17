export function StudioIllustration() {
  return (
    <svg
      viewBox="0 0 700 560"
      role="img"
      aria-label="An isometric room with a green chair, coding desk, plants, chessboard, and a model ION train on the shelf"
    >
      <defs>
        <linearGradient id="room-shadow" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#bfc6aa" stopOpacity=".25" />
          <stop offset="1" stopColor="#bfc6aa" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="365" cy="486" rx="250" ry="44" fill="url(#room-shadow)" />
      <path d="m100 375 230-124 270 139-230 128-270-139Z" fill="#c3af88" />
      <path d="m100 375 270 139v14L100 389Z" fill="#bda783" />
      <path d="m370 514 230-124v14L370 528Z" fill="#ac9878" />
      <path d="M100 375V157L330 34v217Z" fill="#dfdfca" />
      <path d="M330 34 600 173v217L330 251Z" fill="#a9b99c" />
      <path d="m100 157 230-123 270 139-6 5L330 43 106 163Z" fill="#e8e8d6" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path
          key={i}
          d={`M${125 + i * 30} ${389 + i * 15}l230-125`}
          stroke="#ac9575"
          strokeWidth=".7"
          opacity=".6"
        />
      ))}
      <path
        d="m136 177 100-53v102l-100 54Z"
        fill="#8ca99b"
        stroke="#f2eee0"
        strokeWidth="7"
      />
      <path d="m140 214 94-50m-47-12v100" stroke="#f2eee0" strokeWidth="4" />
      <path d="m143 244 25-27 18 4 27-40 15 12v29l-85 45Z" fill="#809b78" />
      <path d="m372 105 173 90v10l-173-90Z" fill="#c5aa7f" />
      <path d="m372 105 18-10 173 90-18 10Z" fill="#e2c89e" />
      <g transform="translate(414 106)">
        <path d="m0 0 95 49 13-7L13-7Z" fill="#f5f3e6" />
        <path d="m0 0 95 49v14L0 14Z" fill="#f7f7ee" />
        <path d="m3 4 88 45v6L3 10Z" fill="#3c5554" />
        <path d="m0 12 95 49v4L0 16Z" fill="#6692a4" />
        <path
          d="m32 16 2 1v14l-2-1m31 2 2 1v14l-2-1"
          stroke="#f1eee2"
          strokeWidth="3"
        />
      </g>
      <path d="m381 152 40 21v45l-40-21Z" fill="#f2e7cb" />
      <circle cx="400" cy="181" r="9" fill="#b8784e" />
      <path d="m388 190 20 10" stroke="#849470" strokeWidth="2" />
      <path d="m270 292 66-37 226 116-63 37Z" fill="#d4bb91" />
      <path d="m270 292 229 116v12L270 305Z" fill="#b59a70" />
      <path d="m499 408 63-37v12l-63 37Z" fill="#ae9166" />
      <path
        d="M282 308v75m207 39v61m61-98v66"
        stroke="#556450"
        strokeWidth="8"
      />
      <path
        d="m355 259 87 45v58l-87-45Z"
        fill="#30493c"
        stroke="#3b4e3e"
        strokeWidth="6"
      />
      <path d="m361 266 75 39v44l-75-39Z" fill="#1c322c" />
      <path
        d="m369 280 26 13m-26-5 37 20m-37-12 18 10"
        stroke="#a3b88b"
        strokeWidth="2"
      />
      <path d="m411 308 17 9m-17-2 10 5" stroke="#cdad70" strokeWidth="2" />
      <path d="m395 343v20m-12-4 24 12" stroke="#334e3f" strokeWidth="5" />
      <path d="m439 339 43 22v31l-43-22Z" fill="#3c5142" />
      <path d="m442 344 36 19v23l-36-18Z" fill="#e7ead6" />
      <path d="m431 373 44 23 12-7-44-23Z" fill="#c8c9b7" />
      <path d="m350 343 55 29-19 10-55-28Z" fill="#eee9d7" />
      <path d="m353 350 35 18m-37-13 28 14" stroke="#b3b49b" strokeWidth="2" />
      <path d="m302 306 21 10v-20l-21-10Z" fill="#b57651" />
      <path d="m307 289-8-30 12 8 5 19 9-17 6 15-13 10" fill="#687e54" />
      <path d="m242 392 114-60 114 60-114 64Z" fill="#c4cbaa" opacity=".8" />
      <path d="m326 362 45 23 35-20-44-23Z" fill="#6e855c" />
      <path d="m326 362 45 23v16l-45-23Z" fill="#576e49" />
      <path d="m371 385 35-20v16l-35 20Z" fill="#536c46" />
      <path d="m365 345 8-42 36 19-5 45-33 18Z" fill="#6a8158" />
      <path
        d="m368 401v44m-20-2 39 19m-20-17-22 13m23-13 23-10"
        stroke="#475b3d"
        strokeWidth="5"
      />
      <path d="m143 336 59-33 39 20-60 34Z" fill="#cbb187" />
      <path d="m143 336 38 21v60l-38-20Z" fill="#b59d77" />
      <path d="m181 357 60-34v60l-60 34Z" fill="#d9c6a0" />
      <path d="m189 368 43-25v31l-43 25Z" fill="#8b9476" />
      <path
        d="m195 367v23m8-29v24m9-30v24m9-29v23"
        stroke="#e2d4af"
        strokeWidth="6"
      />
      <path d="m216 413 49-27 48 25-49 28Z" fill="#d2ba94" />
      <path
        d="m226 411 38-20 36 19-38 21Z"
        fill="#6b8058"
        stroke="#ebe4c9"
        strokeWidth="3"
      />
      <path
        d="m229 411 30 15m-20-20 30 15m-20-20 29 15m-33-5 28-15m-17 21 27-16"
        stroke="#e6dfbf"
        strokeWidth="4"
      />
      <path d="M222 424v27m75-28v24" stroke="#a78e68" strokeWidth="4" />
      <path d="m491 449 30-16 25 13-30 17Z" fill="#eae6cf" />
      <path d="m491 449 25 14v15l-25-14Z" fill="#c7d0af" />
      <ellipse cx="500" cy="466" rx="5" ry="9" fill="#35483c" />
      <ellipse cx="535" cy="463" rx="5" ry="9" fill="#35483c" />
      <ellipse cx="516" cy="444" rx="8" ry="4" fill="#a56943" />
      <path d="m533 394 22 12 20-11-3 35-19 10-17-9Z" fill="#bb7b54" />
      <path
        d="M553 409v-64m0 42-22-28m23 13 21-40"
        stroke="#687a4f"
        strokeWidth="3"
      />
      <ellipse
        cx="535"
        cy="363"
        rx="10"
        ry="23"
        transform="rotate(-35 535 363)"
        fill="#6f8555"
      />
      <ellipse
        cx="570"
        cy="346"
        rx="12"
        ry="27"
        transform="rotate(30 570 346)"
        fill="#829761"
      />
      <ellipse cx="554" cy="342" rx="11" ry="24" fill="#5c774b" />
    </svg>
  );
}
