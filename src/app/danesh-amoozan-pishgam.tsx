
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

const abilities: {
  title: string;
  description: string;
  icon: IconName;
}[] = [
  {
    title: "ایده‌پردازی و خلاقیت",
    description:
      "برای حل مسائل مدرسه و محله، ایده‌های تازه مطرح کنیم و راه‌حل‌های کاربردی پیشنهاد دهیم.",
    icon: "bulb-outline",
  },
  {
    title: "کار گروهی",
    description:
      "با همکاری دوستان، تقسیم مسئولیت و احترام به نظر دیگران، فعالیت‌های مشترک را پیش ببریم.",
    icon: "people-outline",
  },
  {
    title: "مسئولیت‌پذیری",
    description:
      "در برابر محیط مدرسه، محله و جامعه احساس مسئولیت داشته باشیم و به تعهدات خود عمل کنیم.",
    icon: "checkmark-done-outline",
  },
  {
    title: "یادگیری و مهارت‌آموزی",
    description:
      "با یادگیری مهارت‌های علمی، فرهنگی و اجتماعی، برای ساختن آینده‌ای بهتر آماده شویم.",
    icon: "school-outline",
  },
];

const activities: {
  title: string;
  description: string;
  icon: IconName;
}[] = [
  {
    title: "مدرسه‌ای سبزتر",
    description: "مشارکت در پاکیزگی مدرسه و مراقبت از فضای سبز",
    icon: "leaf-outline",
  },
  {
    title: "کتاب برای همه",
    description: "ترویج کتاب‌خوانی و به اشتراک گذاشتن کتاب‌های مفید",
    icon: "book-outline",
  },
  {
    title: "یار مهربان",
    description: "کمک درسی و همراهی با دانش‌آموزانی که به حمایت نیاز دارند",
    icon: "heart-outline",
  },
  {
    title: "محله پویا",
    description: "ارائه ایده برای بهتر شدن محیط زندگی و فعالیت‌های محلی",
    icon: "home-outline",
  },
];

export default function DaneshAmoozanScreen() {
  const router = useRouter();
  const [selectedActivities, setSelectedActivities] = useState<number[]>([]);

  const toggleActivity = (index: number) => {
    setSelectedActivities((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-forward" size={23} color="#124B3A" />
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>دانش‌آموزان پیشگام</Text>
            <Text style={styles.headerSubtitle}>
              نسل امروز، سازندگان فردا
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons name="school-outline" size={27} color="#FFFFFF" />
          </View>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Ionicons name="people" size={39} color="#FFFFFF" />
          </View>

          <Text style={styles.heroTitle}>
            تغییر از ما شروع می‌شود
          </Text>

          <Text style={styles.heroDescription}>
            دانش‌آموزان فقط یادگیرندگان امروز نیستند؛ آن‌ها می‌توانند با
            آگاهی، خلاقیت و مشارکت، در پیشرفت مدرسه، محله و جامعه نقش‌آفرینی
            کنند.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ویژگی‌های یک دانش‌آموز پیشگام</Text>
          <Text style={styles.sectionSubtitle}>
            مهارت‌هایی برای اثرگذاری مثبت در جامعه
          </Text>
        </View>

        {abilities.map((item, index) => (
          <View key={index} style={styles.abilityCard}>
            <View style={styles.abilityIcon}>
              <Ionicons name={item.icon} size={25} color="#1C634B" />
            </View>

            <View style={styles.abilityText}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>
                {item.description}
              </Text>
            </View>
          </View>
        ))}

        <View style={styles.activitiesSection}>
          <Text style={styles.sectionTitle}>از کجا شروع کنیم؟</Text>
          <Text style={styles.sectionSubtitle}>
            فعالیت‌هایی کوچک با نتیجه‌هایی ارزشمند
          </Text>

          {activities.map((item, index) => {
            const selected = selectedActivities.includes(index);

            return (
              <Pressable
                key={index}
                style={[
                  styles.activityCard,
                  selected && styles.activitySelected,
                ]}
                onPress={() => toggleActivity(index)}
              >
                <View style={styles.activityIcon}>
                  <Ionicons name={item.icon} size={24} color="#1C634B" />
                </View>

                <View style={styles.activityText}>
                  <Text style={styles.activityTitle}>{item.title}</Text>
                  <Text style={styles.activityDescription}>
                    {item.description}
                  </Text>
                </View>

                <Ionicons
                  name={selected ? "checkmark-circle" : "add-circle-outline"}
                  size={25}
                  color={selected ? "#1C8A5D" : "#9AA79F"}
                />
              </Pressable>
            );
          })}

          <View style={styles.selectedBox}>
            <Ionicons name="checkmark-done-circle-outline" size={23} color="#1C634B" />
            <Text style={styles.selectedText}>
              {selectedActivities.length === 0
                ? "هنوز فعالیتی انتخاب نکرده‌ای."
                : `${selectedActivities.length} فعالیت برای مشارکت انتخاب کردی.`}
            </Text>
          </View>
        </View>

        <View style={styles.messageCard}>
          <View style={styles.messageIcon}>
            <Ionicons name="megaphone-outline" size={29} color="#FFFFFF" />
          </View>

          <Text style={styles.messageTitle}>صدای ایده‌های دانش‌آموزان</Text>
          <Text style={styles.messageDescription}>
            هر دانش‌آموز می‌تواند با یک پیشنهاد سازنده، یک فعالیت داوطلبانه
            یا کمک به دیگران، آغازگر یک تغییر مثبت باشد.
          </Text>
        </View>

        <View style={styles.footer}>
          <Ionicons name="leaf" size={21} color="#1C634B" />
          <Text style={styles.footerText}>
            آینده را با آگاهی و همکاری می‌سازیم.
          </Text>
          <Text style={styles.footerSmall}>
            به توان مردم | پویش برای ایران
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F7F2",
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 18,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  backButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#E8EFE9",
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: {
    flex: 1,
    marginHorizontal: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#124B3A",
    textAlign: "right",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#78877E",
    textAlign: "right",
    marginTop: 4,
  },
  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#1C634B",
    alignItems: "center",
    justifyContent: "center",
  },
  hero: {
    backgroundColor: "#124B3A",
    borderRadius: 23,
    padding: 22,
    alignItems: "center",
    marginBottom: 27,
  },
  heroIcon: {
    width: 75,
    height: 75,
    borderRadius: 25,
    backgroundColor: "#FFFFFF22",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 12,
  },
  heroDescription: {
    fontSize: 13,
    lineHeight: 25,
    color: "#E2EEE7",
    textAlign: "center",
  },
  sectionHeader: {
    marginBottom: 13,
    alignItems: "flex-end",
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#124B3A",
    textAlign: "right",
  },
  sectionSubtitle: {
    fontSize: 12,
    color: "#89948D",
    marginTop: 5,
    textAlign: "right",
  },
  abilityCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 15,
    marginBottom: 11,
    flexDirection: "row",
    alignItems: "center",
    elevation: 1,
  },
  abilityIcon: {
    width: 49,
    height: 49,
    borderRadius: 15,
    backgroundColor: "#EAF2EC",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 13,
  },
  abilityText: {
    flex: 1,
    alignItems: "flex-end",
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#214D3C",
    marginBottom: 6,
    textAlign: "right",
  },
  cardDescription: {
    fontSize: 12,
    color: "#77847C",
    lineHeight: 21,
    textAlign: "right",
  },
  activitiesSection: {
    marginTop: 18,
    backgroundColor: "#FFFFFF",
    borderRadius: 21,
    padding: 16,
    elevation: 2,
  },
  activityCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F2EF",
  },
  activitySelected: {
    backgroundColor: "#F5FAF6",
  },
  activityIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#EAF2EC",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  activityText: {
    flex: 1,
    alignItems: "flex-end",
    marginLeft: 10,
  },
  activityTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#214D3C",
    marginBottom: 5,
    textAlign: "right",
  },
  activityDescription: {
    fontSize: 11,
    color: "#7B8980",
    lineHeight: 19,
    textAlign: "right",
  },
  selectedBox: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#EAF2EC",
    padding: 12,
    borderRadius: 13,
    marginTop: 14,
    gap: 8,
  },
  selectedText: {
    flex: 1,
    fontSize: 12,
    color: "#315D45",
    textAlign: "right",
  },
  messageCard: {
    backgroundColor: "#286B49",
    borderRadius: 21,
    padding: 21,
    alignItems: "center",
    marginTop: 19,
  },
  messageIcon: {
    width: 57,
    height: 57,
    borderRadius: 19,
    backgroundColor: "#438363",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  messageTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 9,
  },
  messageDescription: {
    fontSize: 12,
    color: "#E0ECE4",
    lineHeight: 23,
    textAlign: "center",
  },
  footer: {
    alignItems: "center",
    paddingTop: 25,
  },
  footerText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#124B3A",
    marginTop: 8,
  },
  footerSmall: {
    fontSize: 11,
    color: "#89948D",
    marginTop: 7,
  },
});
