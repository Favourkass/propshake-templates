import { View, Text } from "react-native";
import tw from "twrnc";
import { Ionicons } from "@expo/vector-icons";

export const StatusPill = ({ status }: { status: string }) => {
  const styles: Record<
    string,
    { bg: string; text: string; dot: string; showCheck?: boolean }
  > = {
    Active: { bg: "#22C55E1A", text: "#16A34A", dot: "#16A34A", showCheck: true },
    Pending: { bg: "#FFCA501A", text: "#A07100", dot: "#FFCA50" },
    Inactive: { bg: "#E5E7EB", text: "#6B7280", dot: "#6B7280" },
  };

  const { bg, text, dot, showCheck } = styles[status] || {
    bg: "#E5E7EB",
    text: "#6B7280",
    dot: "#6B7280",
  };

  return (
    <View
      style={tw.style("px-2 py-0.5 rounded-full flex-row items-center", {
        backgroundColor: bg,
      })}
    >
      {showCheck ? (
        <Ionicons name="checkmark" size={12} color={dot} style={{ marginRight: 4 }} />
      ) : (
        <View
          style={{
            width: 6,
            height: 6,
            borderRadius: 9999,
            backgroundColor: dot,
            marginRight: 4,
          }}
        />
      )}

      <Text style={[tw`text-[11px] font-medium`, { color: text }]}>
        {status}
      </Text>
    </View>
  );
};
