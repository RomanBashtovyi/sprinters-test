import { Badge } from '@/components/ui/badge'
import { Globe, Phone, MapPin } from 'lucide-react'

const CarrierProfile = () => {
  return (
    <div className="bg-transparent p-4 sm:p-6 md:p-8 mb-8">
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 md:gap-6">
        <div className="flex-shrink-0">
          <img
            src="/stripe_logo_Dp4F5YyKm 1.png"
            alt="Stripe Logo"
            className="w-28 h-28 sm:w-36 sm:h-36 md:w-48 md:h-48 lg:w-[189px] lg:h-[189px] object-cover"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="mb-4 sm:mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
                Stripe
              </h1>
              <Badge className="w-[90%] sm:w-auto bg-transparent text-primary border border-primary/50 rounded-none px-4 sm:px-5 py-2 sm:py-2.5 text-sm sm:text-base font-medium self-start sm:self-auto hover:bg-primary/10 hover:border-primary transition-colors">
                43 Поїздок
              </Badge>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-sm sm:text-base">
              <a
                href="https://stripe.com"
                className="flex items-center gap-2 text-primary font-bold hover:underline"
              >
                <Globe className="w-5 h-5 flex-shrink-0" />
                <span className="truncate">
                  https://stripe.com
                </span>
              </a>
              <a
                href="tel:+380735555555"
                className="flex items-center gap-2 text-primary font-bold hover:underline"
              >
                <Phone className="w-5 h-5 flex-shrink-0" />
                +38 (073) 555 55 55
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-5 sm:gap-6 md:gap-8 lg:gap-10">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-6 h-6 sm:w-7 sm:h-7 text-stat-icon"
                >
                  <path
                    d="M8.4678 8.39457L8.46555 8.3964L8.46341 8.39848L8.4678 8.39457ZM18.4219 8.20804C18.3523 8.14099 18.2751 8.08232 18.1919 8.03323C18.0741 7.9639 17.9433 7.91946 17.8076 7.90268C17.672 7.88589 17.5343 7.89711 17.4031 7.93565C17.272 7.97418 17.1501 8.03921 17.0451 8.12671C16.9401 8.21421 16.8541 8.32233 16.7925 8.44437C16.448 9.12306 15.9729 9.72706 15.3945 10.2217C15.483 9.72332 15.5276 9.21813 15.5278 8.71194C15.5297 7.17205 15.1234 5.65915 14.3505 4.32731C13.5775 2.99546 12.4654 1.89223 11.1274 1.12994C10.98 1.04639 10.8138 1.00165 10.6444 0.99993C10.475 0.998205 10.3079 1.03955 10.1588 1.12009C10.0098 1.20062 9.88362 1.31771 9.7922 1.46036C9.70078 1.603 9.6471 1.76654 9.6362 1.93561C9.58024 2.88379 9.33236 3.81073 8.90759 4.66028C8.48282 5.50983 7.88999 6.2643 7.16503 6.87797L6.93456 7.06547C6.17648 7.57556 5.50546 8.20438 4.94726 8.92777C4.07958 10.0209 3.47851 11.3011 3.19172 12.667C2.90493 14.0328 2.94031 15.4467 3.29506 16.7964C3.6498 18.1462 4.31415 19.3948 5.23543 20.4431C6.1567 21.4915 7.30956 22.3107 8.60257 22.836C8.75439 22.898 8.91914 22.9217 9.08229 22.9051C9.24545 22.8884 9.40198 22.8318 9.5381 22.7403C9.67422 22.6488 9.78573 22.5252 9.8628 22.3805C9.93987 22.2357 9.98013 22.0742 9.98003 21.9102C9.97932 21.8041 9.96252 21.6988 9.93023 21.5977C9.7065 20.7567 9.64208 19.8813 9.74028 19.0166C10.6865 20.8014 12.2054 22.216 14.0528 23.0332C14.2783 23.1341 14.5332 23.1477 14.7681 23.0713C16.2277 22.6002 17.5425 21.7638 18.5878 20.6414C19.633 19.519 20.3739 18.148 20.74 16.6586C21.1061 15.1693 21.0853 13.611 20.6796 12.132C20.2739 10.6529 19.4967 9.30215 18.4219 8.20804ZM14.5171 21.0391C13.6454 20.5973 12.8765 19.977 12.2603 19.2186C11.6441 18.4601 11.1944 17.5804 10.9405 16.6368C10.8629 16.319 10.8029 15.9972 10.7608 15.6729C10.7322 15.4663 10.6398 15.2739 10.4965 15.1224C10.3532 14.971 10.1661 14.8681 9.96146 14.8282C9.89841 14.8157 9.8343 14.8095 9.77003 14.8096C9.59427 14.8096 9.42161 14.8558 9.26944 14.9438C9.11728 15.0318 8.991 15.1583 8.90333 15.3106C8.0736 16.7417 7.65633 18.3746 7.69776 20.0284C6.968 19.461 6.35811 18.7544 5.90344 17.9496C5.44876 17.1447 5.15835 16.2577 5.04903 15.3398C4.93971 14.4219 5.01366 13.4914 5.26658 12.6023C5.51951 11.7132 5.94639 10.8831 6.52247 10.1602C6.95989 9.59206 7.48756 9.09952 8.08447 8.70222C8.11032 8.68554 8.1351 8.66728 8.15869 8.64753C8.15869 8.64753 8.45538 8.40205 8.46552 8.39643C9.89022 7.1914 10.9035 5.57195 11.3643 3.76374C12.4538 4.77098 13.1804 6.10977 13.431 7.57225C13.6817 9.03473 13.4425 10.5391 12.7505 11.8516C12.6591 12.0268 12.6216 12.2251 12.6427 12.4215C12.6639 12.618 12.7427 12.8037 12.8693 12.9554C12.9959 13.1071 13.1646 13.2179 13.3541 13.2738C13.5436 13.3297 13.7454 13.3283 13.9341 13.2696C15.4659 12.7895 16.8138 11.8516 17.7964 10.5821C18.3869 11.4544 18.773 12.4487 18.9259 13.491C19.0787 14.5332 18.9944 15.5965 18.6792 16.6017C18.364 17.6068 17.826 18.5279 17.1054 19.2962C16.3847 20.0645 15.5 20.6603 14.5171 21.0391L14.5171 21.0391Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1.5">
                  На ринку від:
                </p>
                <p className="font-bold text-foreground text-base sm:text-lg">
                  Травень 31, 2011
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="18"
                  viewBox="0 0 22 18"
                  fill="none"
                  className="w-6 h-6 sm:w-7 sm:h-7 text-stat-icon"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M11 2C10.4696 2 9.96086 2.21071 9.58579 2.58579C9.21071 2.96086 9 3.46957 9 4C9 4.53043 9.21071 5.03914 9.58579 5.41421C9.96086 5.78929 10.4696 6 11 6C11.5304 6 12.0391 5.78929 12.4142 5.41421C12.7893 5.03914 13 4.53043 13 4C13 3.46957 12.7893 2.96086 12.4142 2.58579C12.0391 2.21071 11.5304 2 11 2ZM8.17157 1.17157C8.92172 0.421427 9.93913 0 11 0C12.0609 0 13.0783 0.421427 13.8284 1.17157C14.5786 1.92172 15 2.93913 15 4C15 5.06087 14.5786 6.07828 13.8284 6.82843C13.0783 7.57857 12.0609 8 11 8C9.93913 8 8.92172 7.57857 8.17157 6.82843C7.42143 6.07828 7 5.06087 7 4C7 2.93913 7.42143 1.92172 8.17157 1.17157ZM4 6C3.73478 6 3.48043 6.10536 3.29289 6.29289C3.10536 6.48043 3 6.73478 3 7C3 7.26522 3.10536 7.51957 3.29289 7.70711C3.48043 7.89464 3.73478 8 4 8C4.26522 8 4.51957 7.89464 4.70711 7.70711C4.89464 7.51957 5 7.26522 5 7C5 6.73478 4.89464 6.48043 4.70711 6.29289C4.51957 6.10536 4.26522 6 4 6ZM1.87868 4.87868C2.44129 4.31607 3.20435 4 4 4C4.79565 4 5.55871 4.31607 6.12132 4.87868C6.68393 5.44129 7 6.20435 7 7C7 7.79565 6.68393 8.55871 6.12132 9.12132C5.55871 9.68393 4.79565 10 4 10C3.20435 10 2.44129 9.68393 1.87868 9.12132C1.31607 8.55871 1 7.79565 1 7C1 6.20435 1.31607 5.44129 1.87868 4.87868ZM18 6C17.7348 6 17.4804 6.10536 17.2929 6.29289C17.1054 6.48043 17 6.73478 17 7C17 7.26522 17.1054 7.51957 17.2929 7.70711C17.4804 7.89464 17.7348 8 18 8C18.2652 8 18.5196 7.89464 18.7071 7.70711C18.8946 7.51957 19 7.26522 19 7C19 6.73478 18.8946 6.48043 18.7071 6.29289C18.5196 6.10536 18.2652 6 18 6ZM15.8787 4.87868C16.4413 4.31607 17.2043 4 18 4C18.7957 4 19.5587 4.31607 20.1213 4.87868C20.6839 5.44129 21 6.20435 21 7C21 7.79565 20.6839 8.55871 20.1213 9.12132C19.5587 9.68393 18.7957 10 18 10C17.2043 10 16.4413 9.68393 15.8787 9.12132C15.3161 8.55871 15 7.79565 15 7C15 6.20435 15.3161 5.44129 15.8787 4.87868ZM11 10.9993C10.2003 10.9993 9.41885 11.2389 8.75658 11.6872C8.13228 12.1098 7.64084 12.6996 7.33765 13.3878L7.09655 16H14.9034L14.6623 13.3878C14.3592 12.6996 13.8677 12.1098 13.2434 11.6872C12.5811 11.2389 11.7997 10.9993 11 10.9993ZM17 16H20V15.0001C20 15 20 15.0001 20 15.0001C20 14.5845 19.8704 14.1791 19.6294 13.8405C19.3884 13.5019 19.0479 13.2467 18.6552 13.1106C18.2625 12.9744 17.8371 12.964 17.4382 13.0808C17.2014 13.1501 16.981 13.2621 16.7871 13.41C16.9262 13.9175 17 14.451 17 15V16ZM15.9298 11.5776C15.51 10.9732 14.9804 10.4479 14.3646 10.031C13.3713 9.35865 12.1994 8.9993 11 8.9993C9.80058 8.9993 8.62867 9.35865 7.63543 10.031C7.01963 10.4479 6.49002 10.9732 6.07024 11.5776C5.77575 11.3995 5.45782 11.2591 5.12365 11.1613C4.32584 10.9278 3.47509 10.9486 2.68967 11.2209C1.90425 11.4932 1.22318 12.0035 0.741149 12.6808C0.259114 13.358 6.07967e-05 14.1686 0 14.9999V17C0 17.5523 0.447715 18 1 18H21C21.5523 18 22 17.5523 22 17V15C21.9999 14.1687 21.7409 13.358 21.2589 12.6808C20.7768 12.0035 20.0958 11.4932 19.3103 11.2209C18.5249 10.9486 17.6742 10.9278 16.8763 11.1613C16.5422 11.2591 16.2242 11.3995 15.9298 11.5776ZM5.21295 13.41C5.01904 13.2621 4.79859 13.1501 4.56183 13.0808C4.16292 12.964 3.73754 12.9744 3.34483 13.1106C2.95212 13.2467 2.61159 13.5019 2.37057 13.8405C2.12957 14.1791 2.00005 14.5844 2 15C2 15 2 15 2 15V16H5V15C5 14.451 5.07383 13.9175 5.21295 13.41Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1.5">
                  Перевезених пасажирів
                </p>
                <p className="font-bold text-foreground text-base sm:text-lg">
                  4000+
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-6 h-6 sm:w-7 sm:h-7 text-stat-icon"
                >
                  <g clipPath="url(#clip0_31352_157)">
                    <path
                      d="M21 13C21 9.13 17.63 6 11 6H3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3 15H19C19.5304 15 20.0391 14.7893 20.4142 14.4142C20.7893 14.0391 21 13.5304 21 13"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3 6V11H20.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3 10V14"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8 11V6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M13 11V6.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3 19H21"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_31352_157">
                      <rect
                        width="24"
                        height="24"
                        fill="white"
                      />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1.5">
                  Автопарк
                </p>
                <p className="font-bold text-foreground text-base sm:text-lg">
                  8 бусів
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 sm:w-7 sm:h-7 text-stat-icon" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1.5">
                  Обслуговуємо
                </p>
                <p className="font-bold text-foreground text-base sm:text-lg">
                  8 країн
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-6 h-6 sm:w-7 sm:h-7 text-stat-icon"
                >
                  <g clipPath="url(#clip0_31352_180)">
                    <path
                      d="M3 21H21"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5 21V7L13 3V21"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M19 21V11L13 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 9V9.01"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 12V12.01"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 15V15.01"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 18V18.01"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_31352_180">
                      <rect
                        width="24"
                        height="24"
                        fill="white"
                      />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1.5">
                  Місто
                </p>
                <p className="font-bold text-foreground text-base sm:text-lg">
                  Львів
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CarrierProfile
