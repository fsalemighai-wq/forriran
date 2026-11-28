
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

const readinessItems: {
  title: string;
  description: string;
  icon: IconName;
}[] = [
  {
    title: "آمادگی خانواده",
    description:
      "اعضای خانواده درباره راه‌های ارتباطی و محل قرار در شرایط اضطراری توافق کنند.",
    icon: "home-outline",
  },
  {
    title: "اطلاع‌رسانی درست",
    description:
      "خبرها را از منابع معتبر دنبال کنیم و از بازنشر شایعات و اطلاعات تأییدنشده بپرهیزیم.",
    icon: "radio-outline",
  },
  {
    title: "همیاری محله",
    description:
      "با شناخت نیازهای همسایگان، به سالمندان و افراد نیازمند حمایت توجه کنیم.",
    icon: "people-outline",
  },
  {
    title: "تداوم آموزش",
    description:
      "برای ادامه یادگیری دانش‌آموزان در شرایط دشوار، از روش‌های جایگزین آموزشی حمایت کنیم.",
    icon: "school-outline",
  },
];

const principles: {
  title: string;
  description: string;
  icon: IconName;
}[] = [
  {
    title: "آگاهی و آرامش",
    description:
      "تصمیم‌گیری آگاهانه و حفظ آرامش، به خانواده و جامعه کمک می‌کند شرایط دشوار را بهتر مدیریت کنند.",
    icon: "bulb-outline",
  },
  {
    title: "همبستگی اجتماعی",
    description:
      "همکاری مردم، گروه‌های داوطلب و نهادهای محلی، توان جامعه را برای عبور از بحران افزایش می‌دهد.",
    icon: "hand-left-outline",
  },
  {
    title: "مسئولیت‌پذیری",
    description:
      "هر فرد می‌تواند با رعایت مسئولیت‌های اجتماعی و کمک به دیگران، سهمی در پایداری کشور داشته باشد.",
    icon: "shield-checkmark-outline",
  },
];

export default function IranAmadehScreen() {
  const router = useRouter();
  const [checkedItems, setCheckedItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setCheckedItems((previous) =>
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
            <Text style={styles.headerTitle}>ایران آماده و پایدار</Text>
            <Text style={styles.headerSubtitle}>
              آمادگی امروز، آرامش فردا
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons name="shield-checkmark-outline" size={27} color="#FFFFFF" />
          </View>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Ionicons name="leaf-outline" size={42} color="#FFFFFF" />
          </View>

          <Text style={styles.heroTitle}>قدرت یک ملت در همبستگی آن است</Text>
          <Text style={styles.heroDescription}>
            جامعه‌ای آماده و پایدار است که مردم آن آگاه، مسئولیت‌پذیر و
            پشتیبان یکدیگر باشند. آمادگی فقط یک وظیفه فردی نیست؛ یک مسئولیت
            مشترک اجتماعی است.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>پایه‌های پایداری اجتماعی</Text>
          <Text style={styles.sectionSubtitle}>
            چند اصل مهم برای ساختن جامعه‌ای آماده‌تر
          </Text>
        </View>

        {principles.map((item, index) => (
          <View key={index} style={styles.principleCard}>
            <View style={styles.principleIcon}>
              <Ionicons name={item.icon} size={25} color="#1C634B" />
            </View>

            <View style={styles.principleText}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>
                {item.description}
              </Text>
            </View>
          </View>
        ))}

        <View style={styles.checklistSection}>
          <View style={styles.checklistHeading}>
            <View style={styles.checklistHeadingIcon}>
              <Ionicons name="clipboard-outline" size={25} color="#FFFFFF" />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.checklistTitle}>چک‌لیست آمادگی من</Text>
              <Text style={styles.checklistSubtitle}>
                برای هر موردی که انجام داده‌ای علامت بزن.
              </Text>
            </View>
          </View>

          <View style={styles.progressContainer}>
            <View style={styles.progressInfo}>
              <Text style={styles.progressLabel}>میزان تکمیل</Text>
              <Text style={styles.progressNumber}>
                {checkedItems.length} از {readinessItems.length}
              </Text>
            </View>

            <View style={styles.progressBackground}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${
                      (checkedItems.length / readinessItems.length) * 100
                    }%`,
                  },
                ]}
              />
            </View>
          </View>

          {readinessItems.map((item, index) => {
            const isChecked = checkedItems.includes(index);

            return (
              <Pressable
                key={index}
                style={[
                  styles.checkItem,
                  isChecked && styles.checkItemDone,
                ]}
                onPress={() => toggleItem(index)}
              >
                <View style={styles.checkItemIcon}>
                  <Ionicons
                    name={item.icon}
                    size={23}
                    color="#1C634B"
                  />
                </View>

                <View style={styles.checkItemText}>
                  <Text style={styles.checkItemTitle}>{item.title}</Text>
                  <Text style={styles.checkItemDescription}>
                    {item.description}
                  </Text>
                </View>

                <Ionicons
                  name={
                    isChecked
                      ? "checkmark-circle"
                      : "ellipse-outline"
                  }
                  size={25}
                  color={isChecked ? "#1C8A5D" : "#A7B4AD"}
                />
              </Pressable>
            );
          })}

          <Text style={styles.checklistNote}>
            این چک‌لیست برای یادآوری مسئولیت‌های اجتماعی طراحی شده است.
          </Text>
        </View>

        <View style={styles.studentCard}>
          <View style={styles.studentIcon}>
            <Ionicons name="school-outline" size={30} color="#FFFFFF" />
          </View>

          <Text style={styles.studentTitle}>سهم دانش‌آموزان چیست؟</Text>
          <Text style={styles.studentDescription}>
            دانش‌آموزان با یادگیری مهارت‌های زندگی، آگاهی‌بخشی مسئولانه،
            مشارکت در فعالیت‌های داوطلبانه و حمایت از هم‌کلاسی‌ها می‌توانند
            نقش مهمی در افزایش تاب‌آوری جامعه داشته باشند.
          </Text>
        </View>

        <View style={styles.footer}>
          <Ionicons name="heart" size={20} color="#1C634B" />
          <Text style={styles.footerText}>
            ایران را با آگاهی، همدلی و همکاری می‌سازیم.
          </Text>
          <Text style={styles.footerSmall}>به توان مردم | پویش  برای ایران</Text>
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
    fontSize: 19,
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
    fontSize: 19,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 12,
  },
  heroDescription: {
    fontSize: 14,
    lineHeight: 25,
    color: "#E2EEE7",
    textAlign: "center",
  },
  sectionHeader: {
    marginBottom: 13,
    alignItems: "flex-end",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#124B3A",
  },
  sectionSubtitle: {
    fontSize: 12,
    color: "#89948D",
    marginTop: 5,
  },
  principleCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 15,
    marginBottom: 11,
    flexDirection: "row",
    alignItems: "center",
    elevation: 1,
  },
  principleIcon: {
    width: 49,
    height: 49,
    borderRadius: 15,
    backgroundColor: "#EAF2EC",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 13,
  },
  principleText: {
    flex: 1,
    alignItems: "flex-end",
  },
  cardTitle: {
    fontSize: 15,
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
  checklistSection: {
    backgroundColor: "#FFFFFF",
    borderRadius: 21,
    padding: 16,
    marginTop: 17,
    marginBottom: 19,
    elevation: 2,
  },
  checklistHeading: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  checklistHeadingIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: "#1C634B",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  checklistTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#124B3A",
    textAlign: "right",
  },
  checklistSubtitle: {
    fontSize: 12,
    color: "#89948D",
    textAlign: "right",
    marginTop: 4,
  },
  progressContainer: {
    marginBottom: 15,
  },
  progressInfo: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 12,
    color: "#69776F",
  },
  progressNumber: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#1C634B",
  },
  progressBackground: {
    height: 8,
    backgroundColor: "#E8EEE9",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#1C8A5D",
    borderRadius: 10,
  },
  checkItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    borderTopWidth: 1,
    borderTopColor: "#F0F2EF",
  },
  checkItemDone: {
    backgroundColor: "#F5FAF6",
  },
  checkItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#EAF2EC",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  checkItemText: {
    flex: 1,
    alignItems: "flex-end",
    marginLeft: 10,
  },
  checkItemTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#214D3C",
    marginBottom: 5,
    textAlign: "right",
  },
  checkItemDescription: {
    fontSize: 11,
    color: "#7B8980",
    lineHeight: 19,
    textAlign: "right",
  },
  checklistNote: {
    fontSize: 11,
    color: "#89948D",
    textAlign: "center",
    marginTop: 12,
    lineHeight: 19,
  },
  studentCard: {
    backgroundColor: "#E9F0E9",
    borderRadius: 21,
    padding: 20,
    alignItems: "center",
    marginBottom: 22,
  },
  studentIcon: {
    width: 57,
    height: 57,
    borderRadius: 19,
    backgroundColor: "#1C634B",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  studentTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#124B3A",
    marginBottom: 9,
  },
  studentDescription: {
    fontSize: 13,
    color: "#53675B",
    lineHeight: 24,
    textAlign: "center",
  },
  footer: {
    alignItems: "center",
    paddingTop: 10,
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
