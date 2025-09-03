import React, { useState, useMemo, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Modal,
  Platform,
} from "react-native";
import tw from "twrnc";
import { imagesAndIcons } from "../../constants/imagesAndIcons"; // ← adjust path
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import DynamicInput from "../../components/Input";
import api from "../../constants/api";

type BillKind = "water" | "estate" | "waste" | "service" | "electricity";
type Status = "Overdue" | "Due Soon" | "Paid";

type Row = {
  id: string;
  kind: BillKind;
  title: string;
  status: Status;
  due: string;
  amount: number;
  paidAt?: string;
};

const ICONS: Record<BillKind, any> = {
  water: imagesAndIcons.wasteBill,
  estate: imagesAndIcons.estateDues,
  waste: imagesAndIcons.wasteBill,
  service: imagesAndIcons.serviceCharge,
  electricity: imagesAndIcons.electricityBill,
};

const ALL: Row[] = [
  {
    id: "1",
    kind: "water",
    title: "Water Bill",
    status: "Overdue",
    due: "Aug 13, 2025",
    amount: 50000,
  },
  {
    id: "2",
    kind: "estate",
    title: "Estate Dues",
    status: "Overdue",
    due: "Jul 13, 2025",
    amount: 80000,
  },
  {
    id: "3",
    kind: "waste",
    title: "Waste Bill",
    status: "Overdue",
    due: "Jul 8, 2025",
    amount: 30000,
  },
  {
    id: "4",
    kind: "service",
    title: "Service Charge",
    status: "Due Soon",
    due: "Aug 15, 2025",
    amount: 150000,
  },
  {
    id: "5",
    kind: "electricity",
    title: "Electricity Bill",
    status: "Due Soon",
    due: "Jul 13, 2025",
    amount: 70000,
  },
  {
    id: "6",
    kind: "water",
    title: "Water Bill",
    status: "Paid",
    due: "Jun 10, 2025",
    amount: 42000,
    paidAt: "Jun 11, 2025",
  },
];

const currency = (n: number) => `₦${n.toLocaleString()}`;

function Pill({ status }: { status: Status }) {
  if (status === "Paid") {
    return (
      <View style={tw`px-2 py-1 rounded-full bg-[#22C55E1A]`}>
        <Text style={tw`text-[11px] text-[#16A34A]`}>Paid</Text>
      </View>
    );
  }
  const isOverdue = status === "Overdue";
  return (
    <View
      style={tw.style(
        "px-2 py-1 rounded-full flex-row items-center",
        isOverdue ? "bg-[#EB001B1A]" : "bg-[#FFCA501A]"
      )}
    >
      <View
        style={tw.style(
          "w-1.5 h-1.5 rounded-full mr-1",
          isOverdue ? "bg-[#EB001B]" : "bg-[#FFCA50]"
        )}
      />
      <Text
        style={tw.style(
          "text-[13px]", // ← removed font-semibold
          isOverdue ? "text-[#EB001B]" : "text-[#A07100]"
        )}
      >
        {status}
      </Text>
    </View>
  );
}

function RowItem({ item, showPayBtn }: { item: Row; showPayBtn: boolean }) {
  const isPaid = item.status === "Paid";

  return (
    <View
      style={tw`flex-row items-center justify-between bg-white rounded-xl border border-[#E6E8F2] px-4 py-3 mb-3`}
    >
      {/* Left Side */}
      <View style={tw`flex-row items-center flex-1`}>
        <Image
          source={ICONS[item.kind]}
          style={tw`w-7 h-7`}
          resizeMode="contain"
        />

        <View style={tw`flex-1 ml-2`}>
          <Text
            style={tw`text-[15px] font-semibold text-[#323232]`}
            numberOfLines={1}
          >
            {item.title}
          </Text>

          {isPaid ? (
            <Text style={tw`text-[12px] text-[#8E8E93] mt-1`}>
              {item.paidAt}
            </Text>
          ) : (
            <View style={tw`flex-row items-center mt-1`}>
              <Pill status={item.status} />
              <Text style={tw`ml-3 text-[12px] text-[#8E8E93]`}>
                {item.due}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Right Side */}
      <View style={tw`items-end ml-3`}>
        <Text style={tw`text-[13px] font-bold text-[#0B0B0B]`}>
          {currency(item.amount)}
        </Text>

        {isPaid ? (
          <Text style={tw`mt-1 text-[12px] font-semibold text-[#0EBE7E]`}>
            Paid
          </Text>
        ) : (
          showPayBtn && (
            <TouchableOpacity
              activeOpacity={0.85}
              style={tw`bg-[#F24A00] rounded-full px-4 py-1.5 mt-2`}
            >
              <Text style={tw`text-white text-[12px] font-bold`}>Pay</Text>
            </TouchableOpacity>
          )
        )}
      </View>
    </View>
  );
}


export default function PaymentHistoryScreen({ navigation }: any) {
  const [tab, setTab] = useState<"outstanding" | "paid">("outstanding");
  const [filterVisible, setFilterVisible] = useState(false);
  const [filterVisibleTwo, setFilterVisibleTwo] = useState(false);
  const [modalOne, setModalOne] = useState(false);
  const [street, setStreet] = useState("");
  const[oustandingBills, setOutStandingBills] = useState([])
  const [setlledBills,setSettledBills] = useState([])
  // Date states
  const [startDate, setStartDate] = useState(new Date(2025, 7, 14));
  const [endDate, setEndDate] = useState(new Date(2025, 7, 31));
  const [showDatePicker, setShowDatePicker] = useState<null | "start" | "end">(
    null
  );

  // Status filter state
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  const data = useMemo(
    () =>
      ALL.filter((r) =>
        tab === "paid" ? r.status === "Paid" : r.status !== "Paid"
      ),
    [tab]
  );
  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
 const fetchSettledBills = async () => {
  try {
    const resp = await api.get("/api/resident/bills/settled");
    // console.log("Settled Bills:", resp.data.data.bills);
    return resp.data;
  } catch (err) {
    console.error("Error fetching settled bills:", err);
  }
};

// Fetch outstanding bills
const fetchOutstandingBills = async () => {
  try {
    const resp = await api.get("/api/resident/bills/outstanding");
    // console.log("outstanding Bills:", resp.data.data.bills);
    setOutStandingBills(resp.data.data.bills)
  } catch (err) {
    console.error("Error fetching outstanding bills:", err);
  }
};
useEffect(() => {
  fetchSettledBills();
  fetchOutstandingBills();
}, []);
  return (
    <View style={tw`flex-1 bg-white pt-12 px-4`}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Image
          source={imagesAndIcons.arrowLeft}
          style={tw`w-7 h-7`}
          resizeMode="contain"
        />
      </TouchableOpacity>
      {/* Header */}
      <View style={tw`flex-row items-center justify-between pt-4`}>
        <Text style={tw`text-[25px] font-bold`}>Payment History</Text>
        <TouchableOpacity
          onPress={() => {
            if (modalOne) {
              setFilterVisible(true);
            } else {
              setFilterVisibleTwo(true);
            }
          }}
        >
          <Image
            source={imagesAndIcons.filtersIcon}
            style={tw`w-6 h-6`}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Top Tabs */}
      <View style={tw`mt-4`}>
        <View style={tw`flex-row`}>
          {[
            { key: "outstanding", label: "Outstanding Bills" },
            { key: "paid", label: "Paid Bills" },
          ].map((t: any) => {
            const active = tab === t.key;
            return (
              <TouchableOpacity
                key={t.key}
                onPress={() => {
                  setTab(t.key);
                  setModalOne(t.key === "outstanding"); // ✅ true if outstanding, false if paid
                }}
                style={tw`w-1/2 pb-2 items-center`}
                activeOpacity={0.8}
              >
                <Text
                  style={[tw.style(
                    "text-[14px] font-semibold text-center",
                    active ? "text-[#F24A00]" : "text-[#8E8E93]"
                  ),{fontWeight:active?500:400}]}
                >
                  {t.label}
                </Text>
                <View
                  style={tw.style(
                    "h-0.5 mt-1 w-full rounded-full",
                    active ? "bg-[#F24A00]" : "bg-transparent"
                  )}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={tw`h-[1px] bg-[#EFEFF4]`} />
      </View>

      {/* List */}
      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <RowItem item={item} showPayBtn={tab === "outstanding"} />
        )}
        contentContainerStyle={tw` pt-3 pb-6`}
        showsVerticalScrollIndicator={false}
      />
      <Modal
        visible={filterVisible}
        transparent
        animationType="slide" // slide up from bottom
        onRequestClose={() => setFilterVisible(false)}
      >
        <View style={tw`flex-1 justify-end bg-black/40`}>
          {/* Bottom Sheet */}
          <View style={tw`bg-white w-full rounded-t-2xl p-5`}>
            {/* Header */}
            <View style={tw`flex-row justify-between items-center mb-4`}>
              <Text style={tw`text-lg font-bold`}>Filters</Text>
              <TouchableOpacity onPress={() => setFilterVisible(false)}>
                <Ionicons name="close" size={22} />
              </TouchableOpacity>
            </View>

            {/* Date Range */}
            <Text style={tw`text-sm mb-2`}>Date Range</Text>
            <View style={tw`flex-row justify-between mb-4`}>
              {/* Start Date */}
              <TouchableOpacity
                onPress={() => setShowDatePicker("start")}
                style={tw`flex-1 border border-gray-300 p-3 rounded-lg mr-2 flex-row justify-between items-center`}
              >
                <Text style={tw`text-gray-600`}>{formatDate(startDate)}</Text>
                <Image
                  source={imagesAndIcons.calendarColored}
                  style={tw`h-5 w-5 ml-2`}
                />
              </TouchableOpacity>

              {/* End Date */}
              <TouchableOpacity
                onPress={() => setShowDatePicker("end")}
                style={tw`flex-1 border border-gray-300 p-3 rounded-lg ml-2 flex-row justify-between items-center`}
              >
                <Text style={tw`text-gray-600`}>{formatDate(endDate)}</Text>
                <Image
                  source={imagesAndIcons.calendarColored}
                  style={tw`h-5 w-5 ml-2`}
                />
              </TouchableOpacity>
            </View>

            {/* Date Picker */}
            {showDatePicker && (
              <DateTimePicker
                value={showDatePicker === "start" ? startDate : endDate}
                mode="date"
                display={Platform.OS === "ios" ? "inline" : "default"}
                onChange={(event, selectedDate) => {
                  const pickerType = showDatePicker;
                  setShowDatePicker(null);
                  if (selectedDate) {
                    if (pickerType === "start") {
                      setStartDate(selectedDate);
                    } else {
                      setEndDate(selectedDate);
                    }
                  }
                }}
              />
            )}

            {/* Status */}
            <Text style={tw`text-sm mb-2`}>Status</Text>
            <View style={tw`flex-row mb-6 flex-wrap`}>
              {["All", "Paid", "Overdue", "Due soon"].map((s) => {
                const isActive = selectedStatus === s;
                return (
                  <TouchableOpacity
                    key={s}
                    onPress={() => setSelectedStatus(s)}
                    style={tw.style(
                      "px-3 py-1 mr-2 mb-2 rounded-full border",
                      isActive
                        ? "bg-[#F24A00] border-0"
                        : "border-gray-300 bg-white"
                    )}
                  >
                    <Text
                      style={tw.style(
                        "text-sm",
                        isActive ? "text-white font-semibold" : "text-gray-600"
                      )}
                    >
                      {s}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <DynamicInput
              label="Amount"
              placeholder="Enter Amount"
              value={street}
              onChangeText={setStreet}
              type="text"
            />
            <Text style={tw`text-sm mb-2`}>Category</Text>
            <View style={tw`flex-row mb-6 flex-wrap`}>
              {["All", "Electricity", "Water", "Waste", "Service"].map((s) => {
                const isActive = selectedStatus === s;
                return (
                  <TouchableOpacity
                    key={s}
                    onPress={() => setSelectedStatus(s)}
                    style={tw.style(
                      "px-3 py-1 mr-2 mb-2 rounded-full border",
                      isActive
                        ? "bg-[#F24A00] border-0"
                        : "border-gray-300 bg-white"
                    )}
                  >
                    <Text
                      style={[
                        tw.style(
                          "text-sm",
                          isActive
                            ? "text-white font-semibold"
                            : "text-gray-600"
                        ),
                        { fontSize: 12.6 },
                      ]}
                    >
                      {s}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {/* Buttons */}
            <View style={tw`flex-row justify-between`}>
              {/* Apply button */}
              <TouchableOpacity
                style={tw`flex-1 bg-[#F24A00] py-3 rounded-full mr-2 items-center`}
              >
                <Text style={tw`text-white font-bold`}>Apply</Text>
              </TouchableOpacity>

              {/* Clear button */}
              <TouchableOpacity
                onPress={() => {
                  setSelectedStatus("All");
                  setStartDate(new Date(2025, 7, 14));
                  setEndDate(new Date(2025, 7, 31));
                }}
                style={tw`flex-1 ml-2`}
              >
                <View
                  style={tw.style("rounded-full items-center", {
                    backgroundColor: "#EDEDED80",
                    paddingVertical: 12,
                  })}
                >
                  <Text style={[tw`font-bold`, { color: "#979797" }]}>
                    Clear
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      <Modal
        visible={filterVisibleTwo}
        transparent
        animationType="slide" // slide up from bottom
        onRequestClose={() => setFilterVisibleTwo(false)}
      >
        <View style={tw`flex-1 justify-end bg-black/40`}>
          {/* Bottom Sheet */}
          <View style={tw`bg-white w-full rounded-t-2xl p-5`}>
            {/* Header */}
            <View style={tw`flex-row justify-between items-center mb-4`}>
              <Text style={tw`text-lg font-bold`}>Filters</Text>
              <TouchableOpacity onPress={() => setFilterVisibleTwo(false)}>
                <Ionicons name="close" size={22} />
              </TouchableOpacity>
            </View>

            {/* Date Range */}
            <Text style={tw`text-sm mb-2`}>Date Range</Text>
            <View style={tw`flex-row justify-between mb-4`}>
              {/* Start Date */}
              <TouchableOpacity
                onPress={() => setShowDatePicker("start")}
                style={tw`flex-1 border border-gray-300 p-3 rounded-lg mr-2 flex-row justify-between items-center`}
              >
                <Text style={tw`text-gray-600`}>{formatDate(startDate)}</Text>
                <Image
                  source={imagesAndIcons.calendarColored}
                  style={tw`h-5 w-5 ml-2`}
                />
              </TouchableOpacity>

              {/* End Date */}
              <TouchableOpacity
                onPress={() => setShowDatePicker("end")}
                style={tw`flex-1 border border-gray-300 p-3 rounded-lg ml-2 flex-row justify-between items-center`}
              >
                <Text style={tw`text-gray-600`}>{formatDate(endDate)}</Text>
                <Image
                  source={imagesAndIcons.calendarColored}
                  style={tw`h-5 w-5 ml-2`}
                />
              </TouchableOpacity>
            </View>

            {/* Date Picker */}
            {showDatePicker && (
              <DateTimePicker
                value={showDatePicker === "start" ? startDate : endDate}
                mode="date"
                display={Platform.OS === "ios" ? "inline" : "default"}
                onChange={(event, selectedDate) => {
                  const pickerType = showDatePicker;
                  setShowDatePicker(null);
                  if (selectedDate) {
                    if (pickerType === "start") {
                      setStartDate(selectedDate);
                    } else {
                      setEndDate(selectedDate);
                    }
                  }
                }}
              />
            )}

            {/* Status */}
            <DynamicInput
              label="Amount"
              placeholder="Enter Amount"
              value={street}
              onChangeText={setStreet}
              type="text"
            />
            <Text style={tw`text-sm mb-2`}>Category</Text>
            <View style={tw`flex-row mb-6 flex-wrap`}>
              {["All", "Electricity", "Water", "Waste", "Service"].map((s) => {
                const isActive = selectedStatus === s;
                return (
                  <TouchableOpacity
                    key={s}
                    onPress={() => setSelectedStatus(s)}
                    style={tw.style(
                      "px-3 py-1 mr-2 mb-2 rounded-full border",
                      isActive
                        ? "bg-[#F24A00] border-0"
                        : "border-gray-300 bg-white"
                    )}
                  >
                    <Text
                      style={[
                        tw.style(
                          "text-sm",
                          isActive
                            ? "text-white font-semibold"
                            : "text-gray-600"
                        ),
                        { fontSize: 12.6 },
                      ]}
                    >
                      {s}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {/* Buttons */}
            <View style={tw`flex-row justify-between`}>
              {/* Apply button */}
              <TouchableOpacity
                style={tw`flex-1 bg-[#F24A00] py-3 rounded-full mr-2 items-center`}
              >
                <Text style={tw`text-white font-bold`}>Apply</Text>
              </TouchableOpacity>

              {/* Clear button */}
              <TouchableOpacity
                onPress={() => {
                  setSelectedStatus("All");
                  setStartDate(new Date(2025, 7, 14));
                  setEndDate(new Date(2025, 7, 31));
                }}
                style={tw`flex-1 ml-2`}
              >
                <View
                  style={tw.style("rounded-full items-center", {
                    backgroundColor: "#EDEDED80",
                    paddingVertical: 12,
                  })}
                >
                  <Text style={[tw`font-bold`, { color: "#979797" }]}>
                    Clear
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
