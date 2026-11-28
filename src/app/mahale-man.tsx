
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

const activities: {
  title: string;
  description: string;
  icon: IconName;
  color: string;
}[] = [
  {
    title: "زیباسازی فضای سبز",
    description: "پیشنهادهایی برای رسیدگی به پارک‌ها و فضای سبز محله",
    icon: "leaf-outline",
    color: "#E7F3E8",
  },
  {
    title: "محله پاکیزه",
    description: "همکاری برای پاکیزگی و تفکیک زباله",
    icon: "trash-outline",
    color: "#E9EFF8",
  },
  {
    title: "همسایه مهربان",
    description: "توجه به سالمندان و خانواده‌های نیازمند",
    icon: "heart-outline",
    color: "#FFF0E2",
  },
];

export default function MahaleManScreen() {
  const router = useRouter();
  const [neighborhood, setNeighborhood] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const addSuggestion = () => {
    const cleanText = suggestion.trim();

    if (!cleanText) return;

    setSuggestions((previous) => [cleanText, ...previous]);
    setSuggestion("");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-forward" size={25} color="#FFFFFF" />
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>محله من</Text>
            <Text style={styles.headerSubtitle}>
              از محله خودمان شروع کنیم
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons name="location" size={27} color="#FFFFFF" />
          </View>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Ionicons name="people-outline" size={35} color="#28734D" />
          </View>

          <Text style={styles.heroTitle}>
            محله بهتر، با مشارکت همه
          </Text>

          <Text style={styles.heroDescription}>
            هر شهروند می‌تواند با یک ایده،
            یک پیشنهاد یا یک اقدام کوچک،
            در بهتر شدن محل زندگی خود نقش داشته باشد.
          </Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>محله خودت را معرفی کن</Text>

          <View style={styles.inputCard}>
            <Text style={styles.inputLabel}>نام محله یا منطقه</Text>

            <TextInput
              style={styles.textInput}
              placeholder="مثلاً: محله بهارستان"
              placeholderTextColor="#A0AAA2"
              value={neighborhood}
              onChangeText={setNeighborhood}
              textAlign="right"
            />

            <View style={styles.neighborhoodResult}>
              <Ionicons
                name="location-outline"
                size={19}
                color="#398357"
              />
              <Text style={styles.neighborhoodText}>
                {neighborhood.trim()
                  ? `محله انتخاب‌شده: ${neighborhood}`
                  : "نام محله‌ات را وارد کن"}
              </Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>زمینه‌های مشارکت</Text>

          {activities.map((item, index) => (
            <View key={index} style={styles.activityCard}>
              <View style={styles.activityText}>
                <Text style={styles.activityTitle}>{item.title}</Text>
                <Text style={styles.activityDescription}>
                  {item.description}
                </Text>
              </View>

              <View
                style={[
                  styles.activityIcon,
                  { backgroundColor: item.color },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={27}
                  color="#286B49"
                />
              </View>
            </View>
          ))}

          <Text style={styles.sectionTitle}>پیشنهاد تو برای محله</Text>

          <View style={styles.inputCard}>
            <Text style={styles.inputLabel}>
              چه چیزی می‌تواند محله‌ات را بهتر کند؟
            </Text>

            <TextInput
              style={styles.suggestionInput}
              placeholder="ایده یا پیشنهادت را اینجا بنویس..."
              placeholderTextColor="#A0AAA2"
              value={suggestion}
              onChangeText={setSuggestion}
              multiline
              textAlign="right"
              textAlignVertical="top"
            />

            <Pressable
              style={({ pressed }) => [
                styles.submitButton,
                { opacity: pressed ? 0.75 : 1 },
              ]}
              onPress={addSuggestion}
            >
              <Ionicons name="send-outline" size={19} color="#FFFFFF" />
              <Text style={styles.submitButtonText}>
                ثبت پیشنهاد
              </Text>
            </Pressable>
          </View>

          {suggestions.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>
                پیشنهادهای ثبت‌شده
              </Text>

              {suggestions.map((item, index) => (
                <View key={index} style={styles.savedSuggestion}>
                  <Ionicons
                    name="checkmark-circle"
                    size={21}
                    color="#398357"
                  />
                  <Text style={styles.savedSuggestionText}>
                    {item}
                  </Text>
                </View>
              ))}
            </>
          )}

          <View style={styles.infoBox}>
            <Ionicons
              name="information-circle-outline"
              size={22}
              color="#A77B35"
            />
            <Text style={styles.infoText}>
              پیشنهادهای این بخش در حال حاضر فقط روی دستگاه شما نمایش داده
              می‌شوند و هنوز به سامانه مرکزی ارسال نمی‌شوند.
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Ionicons name="leaf-outline" size={20} color="#34754F" />
          <Text style={styles.footerText}>
            به توان مردم | محله من
          </Text>
          <Text style={styles.footerCaption}>
            تغییر از محله ما آغاز می‌شود
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F7F2",
  },
  header: {
    backgroundColor: "#124B3A",
    paddingTop: 55,
    paddingBottom: 24,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: {
    flex: 1,
    alignItems: "flex-end",
    marginRight: 12,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "bold",
  },
  headerSubtitle: {
    color: "#D4E6D9",
    fontSize: 12,
    marginTop: 5,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#28694F",
    alignItems: "center",
    justifyContent: "center",
  },
  hero: {
    backgroundColor: "#E8F2E8",
    margin: 17,
    borderRadius: 22,
    padding: 22,
    alignItems: "center",
  },
  heroIcon: {
    width: 65,
    height: 65,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#24583B",
  },
  heroDescription: {
    fontSize: 13,
    color: "#617467",
    textAlign: "center",
    lineHeight: 24,
    marginTop: 10,
  },
  content: {
    paddingHorizontal: 17,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#263F32",
    textAlign: "right",
    marginTop: 15,
    marginBottom: 13,
  },
  inputCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#405B49",
    textAlign: "right",
    marginBottom: 12,
  },
  textInput: {
    backgroundColor: "#F6F7F3",
    borderRadius: 12,
    padding: 13,
    fontSize: 13,
    color: "#263E32",
    borderWidth: 1,
    borderColor: "#E8ECE6",
  },
  neighborhoodResult: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 7,
    marginTop: 12,
  },
  neighborhoodText: {
    fontSize: 12,
    color: "#718076",
  },
  activityCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 15,
    marginBottom: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  activityText: {
    flex: 1,
    alignItems: "flex-end",
    marginRight: 12,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#294435",
  },
  activityDescription: {
    fontSize: 11,
    color: "#78847C",
    textAlign: "right",
    lineHeight: 20,
    marginTop: 6,
  },
  activityIcon: {
    width: 51,
    height: 51,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  suggestionInput: {
    minHeight: 110,
    backgroundColor: "#F6F7F3",
    borderRadius: 12,
    padding: 13,
    fontSize: 13,
    color: "#263E32",
    borderWidth: 1,
    borderColor: "#E8ECE6",
  },
  submitButton: {
    backgroundColor: "#1C634B",
    borderRadius: 13,
    padding: 14,
    marginTop: 13,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
  savedSuggestion: {
    backgroundColor: "#EAF3EA",
    borderRadius: 13,
    padding: 13,
    marginBottom: 9,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 9,
  },
  savedSuggestionText: {
    flex: 1,
    color: "#355B40",
    fontSize: 13,
    textAlign: "right",
    lineHeight: 22,
  },
  infoBox: {
    backgroundColor: "#FFF7E8",
    borderRadius: 15,
    padding: 14,
    flexDirection: "row-reverse",
    alignItems: "center",
    marginTop: 15,
    gap: 9,
  },
  infoText: {
    flex: 1,
    fontSize: 11,
    color: "#806A48",
    textAlign: "right",
    lineHeight: 21,
  },
  footer: {
    alignItems: "center",
    paddingVertical: 25,
  },
  footerText: {
    color: "#476653",
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 8,
  },
  footerCaption: {
    color: "#91A095",
    fontSize: 11,
    marginTop: 5,
  },
});
