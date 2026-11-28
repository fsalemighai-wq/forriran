
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const opportunities = [
  {
    id: "1",
    title: "حمایت از خانواده‌ها",
    description: "همراهی با خانواده‌های نیازمند و تهیه اقلام ضروری زندگی",
    icon: "heart-outline" as const,
    color: "#E9F3EC",
  },
  {
    id: "2",
    title: "یار مهربان",
    description: "کمک به دانش‌آموزان درسی و فراهم‌کردن کتاب و لوازم آموزشی",
    icon: "book-outline" as const,
    color: "#F2EFE4",
  },
  {
    id: "3",
    title: "همراه سالمندان",
    description: "وقت‌گذرانی، گفت‌وگو و کمک به سالمندان محله",
    icon: "people-outline" as const,
    color: "#EAF0F5",
  },
  {
    id: "4",
    title: "محله مهربان",
    description: "مشارکت در فعالیت‌های داوطلبانه و رسیدگی به نیازهای محله",
    icon: "home-outline" as const,
    color: "#F5ECE8",
  },
  {
    id: "5",
    title: "همیاری در شرایط جنگی و بحران",
    description:
      "کمک به خانواده‌های آسیب‌دیده، تهیه اقلام ضروری، حمایت از کودکان و سالمندان و همکاری با گروه‌های امدادی معتبر",
    icon: "medkit-outline" as const,
    color: "#F8E9E9",
  },
];

export default function DastHayeHamdelScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const submitRequest = () => {
    if (!selected) {
      Alert.alert(
        "انتخاب زمینه همکاری",
        "لطفاً یکی از زمینه‌های مشارکت را انتخاب کن."
      );
      return;
    }

    if (!name.trim()) {
      Alert.alert(
        "نام و نام خانوادگی",
        "لطفاً نامت را وارد کن."
      );
      return;
    }

    Alert.alert(
      "ثبت اولیه انجام شد",
      "اطلاعات شما در همین نسخه آزمایشی ثبت دائمی نمی‌شود. برای ثبت واقعی، باید سامانه به پایگاه داده متصل شود."
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-forward" size={23} color="#174B39" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>دست‌های همدل</Text>

          <Text style={styles.headerSubtitle}>
            مهربانی، وقتی معنا پیدا می‌کند که به عمل تبدیل شود
          </Text>
        </View>

        <View style={styles.banner}>
          <View style={styles.bannerIcon}>
            <Ionicons name="hand-left-outline" size={34} color="#FFFFFF" />
          </View>

          <Text style={styles.bannerTitle}>
            هر قدم کوچک، یک امید بزرگ
          </Text>

          <Text style={styles.bannerText}>
            با مشارکت داوطلبانه، می‌توانیم محله‌ای مهربان‌تر و جامعه‌ای
            همدل‌تر بسازیم.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>زمینه‌های مشارکت</Text>

        <Text style={styles.sectionDescription}>
          زمینه‌ای را که دوست داری در آن همکاری کنی انتخاب کن.
        </Text>

        {opportunities.map((item) => {
          const isSelected = selected === item.id;

          return (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.opportunityCard,
                isSelected && styles.selectedCard,
              ]}
              onPress={() => setSelected(item.id)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.iconBox,
                  { backgroundColor: item.color },
                ]}
              >
                <Ionicons name={item.icon} size={27} color="#286B49" />
              </View>

              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{item.title}</Text>

                <Text style={styles.cardDescription}>
                  {item.description}
                </Text>
              </View>

              <Ionicons
                name={
                  isSelected
                    ? "checkmark-circle"
                    : "ellipse-outline"
                }
                size={23}
                color={isSelected ? "#24734E" : "#AAB5AD"}
              />
            </TouchableOpacity>
          );
        })}

        <View style={styles.emergencyBox}>
          <View style={styles.emergencyHeader}>
            <Ionicons
              name="information-circle-outline"
              size={23}
              color="#A34D4D"
            />
            <Text style={styles.emergencyTitle}>
              نکته مهم درباره امدادرسانی
            </Text>
          </View>

          <Text style={styles.emergencyText}>
            در شرایط جنگی و بحران، امنیت داوطلبان و آسیب‌دیدگان اهمیت
            زیادی دارد. فعالیت‌های امدادی باید با هماهنگی هلال‌احمر
            و نهادهای مسئول انجام شود. از ورود به مناطق خطرناک و
            انجام اقدامات امدادی بدون آموزش و هماهنگی خودداری کنید.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.sectionTitle}>اعلام آمادگی</Text>

          <Text style={styles.sectionDescription}>
            برای اعلام آمادگی، اطلاعات زیر را وارد کن.
          </Text>

          <Text style={styles.inputLabel}>
            نام و نام خانوادگی
          </Text>

          <TextInput
            style={styles.input}
            placeholder="نام خود را وارد کنید"
            placeholderTextColor="#9AA69E"
            value={name}
            onChangeText={setName}
            textAlign="right"
          />

          <Text style={styles.inputLabel}>
            توضیحات (اختیاری)
          </Text>

          <TextInput
            style={[styles.input, styles.multilineInput]}
            placeholder="چطور می‌توانی همکاری کنی؟"
            placeholderTextColor="#9AA69E"
            value={description}
            onChangeText={setDescription}
            multiline
            textAlign="right"
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={styles.submitButton}
            onPress={submitRequest}
            activeOpacity={0.85}
          >
            <Text style={styles.submitText}>
              ثبت اعلام آمادگی
            </Text>

            <Ionicons name="arrow-back" size={19} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Ionicons name="heart" size={17} color="#B66A5A" />

          <Text style={styles.footerText}>
            با همدلی، هیچ‌کس در محله تنها نمی‌ماند.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F7F2",
  },

  header: {
    paddingTop: 55,
    paddingHorizontal: 22,
    paddingBottom: 20,
  },

  backButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#E9F0EA",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  headerTitle: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#174B39",
    textAlign: "right",
  },

  headerSubtitle: {
    fontSize: 13,
    color: "#77847B",
    textAlign: "right",
    marginTop: 8,
  },

  banner: {
    marginHorizontal: 20,
    backgroundColor: "#174B39",
    borderRadius: 22,
    padding: 22,
    alignItems: "flex-end",
  },

  bannerIcon: {
    width: 57,
    height: 57,
    borderRadius: 18,
    backgroundColor: "#28654D",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  bannerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "right",
  },

  bannerText: {
    fontSize: 13,
    lineHeight: 23,
    color: "#DCE9E0",
    textAlign: "right",
    marginTop: 9,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#174B39",
    textAlign: "right",
    marginTop: 27,
    marginHorizontal: 21,
  },

  sectionDescription: {
    fontSize: 12,
    color: "#829087",
    textAlign: "right",
    marginHorizontal: 21,
    marginTop: 7,
    marginBottom: 13,
  },

  opportunityCard: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginBottom: 11,
    padding: 14,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#EAEDE8",
    gap: 12,
  },

  selectedCard: {
    borderColor: "#36845B",
    backgroundColor: "#F2F8F3",
  },

  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },

  cardText: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#254B39",
    textAlign: "right",
  },

  cardDescription: {
    fontSize: 11,
    lineHeight: 19,
    color: "#7D8980",
    textAlign: "right",
    marginTop: 5,
  },

  emergencyBox: {
    marginHorizontal: 20,
    marginTop: 5,
    padding: 16,
    backgroundColor: "#F8EEEE",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F0DCDC",
  },

  emergencyHeader: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
    marginBottom: 9,
  },

  emergencyTitle: {
    color: "#994D4D",
    fontSize: 13,
    fontWeight: "bold",
  },

  emergencyText: {
    color: "#795D5D",
    fontSize: 11,
    lineHeight: 22,
    textAlign: "right",
  },

  form: {
    marginHorizontal: 20,
    marginTop: 18,
    padding: 17,
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "#EAEDE8",
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#315440",
    textAlign: "right",
    marginTop: 15,
    marginBottom: 8,
  },

  input: {
    backgroundColor: "#F7F8F5",
    borderWidth: 1,
    borderColor: "#E5EAE4",
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 13,
    fontSize: 13,
    color: "#254B39",
  },

  multilineInput: {
    height: 95,
  },

  submitButton: {
    backgroundColor: "#1C634B",
    borderRadius: 13,
    padding: 15,
    marginTop: 19,
    flexDirection: "row-reverse",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
  },

  submitText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  footer: {
    flexDirection: "row-reverse",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 25,
    marginBottom: 35,
  },

  footerText: {
    fontSize: 12,
    color: "#77847B",
  },
});
