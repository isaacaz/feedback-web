import Lottie, { type LottieComponentProps } from "lottie-react";
import successAnimation from "@/assets/animations/success.json";
import { cn } from "@/lib/utils";

type Props = Omit<LottieComponentProps, "animationData">;

export const SuccessAnimation: React.FC<Props> = ({ className, ...rest }) => {
  return (
    <Lottie
      animationData={successAnimation}
      loop={false}
      className={cn(["size-52", className])}
      {...rest}
    />
  );
};
