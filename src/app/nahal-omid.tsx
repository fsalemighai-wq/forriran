
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const campaigns = [
  {
    id: "1",
    title: "کاشت نهال در محله",
    description: "با مشارکت همسایگان، فضای سبز محله را گسترش دهیم.",
    details:
      "در این پویش می‌توانیم با همکاری اهالی و دانش‌آموزان، برای افزایش فضای سبز محله تلاش کنیم. انتخاب محل مناسب و هماهنگی با مسئولان شهری، از مراحل اولیه این فعالیت است.",
    icon: "leaf-outline" as const,
    color: "#E7F3E8",
  },
  {
    id: "2",
    title: "کتاب برای همه",
    description: "جمع‌آوری و اهدای کتاب به دانش‌آموزان نیازمند.",
    details:
      "هدف این پویش، ترویج فرهنگ مطالعه و فراهم‌کردن فرصت دسترسی بیشتر به کتاب است. کتاب‌های سالم و مناسب سن دانش‌آموزان می‌توانند پس از بررسی و دسته‌بندی اهدا شوند.",
    icon: "book-outline" as const,
    color: "#E9EFF8",
  },
  {
    id: "3",
    title: "محله مهربان",
    description: "حمایت داوطلبانه از سالمندان و خانواده‌های نیازمند.",
    details:
      "در این فعالیت، با هماهنگی مراکز و گروه‌های معتبر محلی می‌توان در برنامه‌های حمایتی، فرهنگی و اجتماعی مشارکت کرد و برای بهترشدن شرایط زندگی افراد نیازمند قدم برداشت.",
    icon: "heart-outline" as const,
    color: "#FFF0E2",
  },
];

export default function NahalOmidScreen() {
  const router = useRouter();

  const [expandedCampaign, setExpandedCampaign] = useState<string | null>(null);
  const [interestedCampaigns, setInterestedCampaigns] = useState<string[]>([]);

  const toggleCampaign = (id: string) => {
    setExpandedCampaign((current) => current === id ? null : id);
  };

  const toggleInterest = (id: string) => {
    setInterestedCampaigns((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-forward" size={27} color="#FFFFFF" />
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>نهال امید</Text>
            <Text style={styles.headerSubtitle}>
              هر قدم، یک آغاز تازه
            </Text>
          </View>

          <Ionicons name="leaf" size={30} color="#FFFFFF" />
        </View>

        <View style={styles.intro}>
          <View style={styles.introIcon}>
            <Ionicons name="flower-outline" size={35} color="#28734D" />
          </View>

          <Text style={styles.introTitle}>
            امید را با هم می‌کاریم
          </Text>

          <Text style={styles.introText}>
            با مشارکت مردم و دانش‌آموزان،
            می‌توانیم تغییرهای کوچک اما ماندگار
            در محله‌های خود ایجاد کنیم.
          </Text>

          <View style={styles.introStats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {campaigns.length}
              </Text>
              <Text style={styles.statLabel}>پویش پیشنهادی</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {interestedCampaigns.length}
              </Text>
              <Text style={styles.statLabel}>موردعلاقه شما</Text>
            </View>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionBadge}>
              <Ionicons name="sparkles-outline" size={16} color="#43865B" />
              <Text style={styles.sectionBadgeText}>ایده‌های مشارکت</Text>
            </View>

            <Text style={styles.sectionTitle}>
              پویش‌های پیشنهادی
            </Text>
          </View>

          {campaigns.map((item) => {
            const isExpanded = expandedCampaign === item.id;
            const isInterested = interestedCampaigns.includes(item.id);

            return (
              <View key={item.id} style={styles.campaignCard}>
                <Pressable
                  onPress={() => toggleCampaign(item.id)}
                  style={styles.cardTop}
                >
                  <View style={styles.expandIcon}>
                    <Ionicons
                      name={isExpanded ? "chevron-up" : "chevron-down"}
                      size={19}
                      color="#648071"
                    />
                  </View>

                  <View style={styles.cardText}>
                    <Text style={styles.cardTitle}>
                      {item.title}
                    </Text>

                    <Text style={styles.cardDescription}>
                      {item.description}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.cardIcon,
                      { backgroundColor: item.color },
                    ]}
                  >
                    <Ionicons
                      name={item.icon}
                      size={29}
                      color="#286B49"
                    />
                  </View>
                </Pressable>

                {isExpanded && (
                  <View style={styles.details}>
                    <View style={styles.detailsDivider} />

                    <Text style={styles.detailsTitle}>
                      درباره این پویش
                    </Text>

                    <Text style={styles.detailsText}>
                      {item.details}
                    </Text>

                    <Pressable
                      onPress={() => toggleInterest(item.id)}
                      style={[
                        styles.interestButton,
                        isInterested && styles.interestButtonActive,
                      ]}
                    >
                      <Ionicons
                        name={isInterested ? "checkmark-circle" : "heart-outline"}
                        size={19}
                        color={isInterested ? "#FFFFFF" : "#28734D"}
                      />

                      <Text
                        style={[
                          styles.interestButtonText,
                          isInterested && styles.interestButtonTextActive,
                        ]}
                      >
                        {isInterested ? "در فهرست علاقه‌مندی‌ها" : "به این پویش علاقه‌مندم"}
                      </Text>
                    </Pressable>
                  </View>
                )}

                <Pressable
                  onPress={() => toggleCampaign(item.id)}
                  style={styles.cardBottom}
                >
                  <Text style={styles.status}>
                    {isExpanded ? "بستن توضیحات" : "مشاهده جزئیات"}
                  </Text>

                  <Ionicons
                    name={isExpanded ? "chevron-up" : "arrow-back-circle-outline"}
                    size={19}
                    color="#43865B"
                  />
                </Pressable>
              </View>
            );
          })}

          <View style={styles.note}>
            <Ionicons
              name="information-circle-outline"
              size={22}
              color="#A77B35"
            />

            <Text style={styles.noteText}>
              این پویش‌ها نمونه‌های اولیه هستند.
              فعالیت‌های واقعی پس از بررسی و تأیید
              مسئولان مربوطه ثبت می‌شوند.
            </Text>
          </View>

          <View style={styles.footer}>
            <Ionicons name="leaf-outline" size={20} color="#43865B" />
            <Text style={styles.footerText}>
              تغییرهای بزرگ، از قدم‌های کوچک آغاز می‌شوند.
            </Text>
          </View>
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
    backgroundColor: "#124B3A",
    paddingTop: 55,
    paddingBottom: 24,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backButton: {
    padding: 5,
  },
  headerText: {
    alignItems: "flex-end",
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
  intro: {
    backgroundColor: "#E8F2E8",
    margin: 17,
    borderRadius: 22,
    padding: 22,
    alignItems: "center",
  },
  introIcon: {
    width: 65,
    height: 65,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  introTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#24583B",
  },
  introText: {
    fontSize: 13,
    color: "#617467",
    textAlign: "center",
    lineHeight: 24,
    marginTop: 10,
  },
  introStats: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    paddingVertical: 12,
    paddingHorizontal: 25,
    marginTop: 20,
    width: "100%",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#28734D",
  },
  statLabel: {
    fontSize: 11,
    color: "#758278",
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 35,
    backgroundColor: "#E7EDE7",
  },
  content: {
    paddingHorizontal: 17,
  },
  sectionHeader: {
    marginBottom: 15,
    alignItems: "flex-end",
  },
  sectionBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#E8F2E8",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 8,
  },
  sectionBadgeText: {
    fontSize: 10,
    color: "#43865B",
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#263F32",
    textAlign: "right",
  },
  campaignCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 13,
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardText: {
    flex: 1,
    alignItems: "flex-end",
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#294435",
  },
  cardDescription: {
    fontSize: 12,
    color: "#78847C",
    textAlign: "right",
    lineHeight: 22,
    marginTop: 7,
  },
  cardIcon: {
    width: 54,
    height: 54,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  expandIcon: {
    width: 27,
    alignItems: "center",
  },
  details: {
    marginTop: 15,
  },
  detailsDivider: {
    height: 1,
    backgroundColor: "#F0F0EC",
    marginBottom: 13,
  },
  detailsTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#345B43",
    textAlign: "right",
    marginBottom: 7,
  },
  detailsText: {
    fontSize: 12,
    color: "#718078",
    textAlign: "right",
    lineHeight: 24,
  },
  interestButton: {
    marginTop: 14,
    backgroundColor: "#E8F2E8",
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 13,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
  },
  interestButtonActive: {
    backgroundColor: "#28734D",
  },
  interestButtonText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#28734D",
  },
  interestButtonTextActive: {
    color: "#FFFFFF",
  },
  cardBottom: {
    borderTopWidth: 1,
    borderTopColor: "#F0F0EC",
    marginTop: 14,
    paddingTop: 11,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 6,
  },
  status: {
    fontSize: 11,
    color: "#43865B",
  },
  note: {
    backgroundColor: "#FFF7E8",
    borderRadius: 15,
    padding: 14,
    flexDirection: "row-reverse",
    alignItems: "center",
    marginTop: 7,
    marginBottom: 18,
    gap: 9,
  },
  noteText: {
    flex: 1,
    fontSize: 11,
    color: "#806A48",
    textAlign: "right",
    lineHeight: 21,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
    marginBottom: 30,
  },
  footerText: {
    fontSize: 11,
    color: "#789080",
  },
});
