import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { CAREERS_EMAIL, JOB_OPENINGS } from '../data/careers.ts';

/**
 * Lightweight footer section listing open company roles and contact email (REQ-6).
 */
export function CareersFooter() {
  const handleEmailPress = () => {
    Linking.openURL(`mailto:${CAREERS_EMAIL}`).catch(() => {
      // Devices without a configured mail app should fail silently rather than crash.
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Careers at Fundfolio</Text>
      <Text style={styles.subtext}>Current openings:</Text>

      <View style={styles.list}>
        {JOB_OPENINGS.map((job) => (
          <View key={job.id} style={styles.item}>
            <Text style={styles.jobTitle}>{job.title}</Text>
            <Text style={styles.jobMeta}>
              {job.location} · {job.type}
            </Text>
          </View>
        ))}
      </View>

      <Pressable onPress={handleEmailPress} accessibilityRole="link">
        <Text style={styles.emailText}>
          Send your resume to <Text style={styles.emailLink}>{CAREERS_EMAIL}</Text>
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    marginTop: 6,
  },
  heading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtext: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
    marginBottom: 10,
  },
  list: {
    gap: 8,
    marginBottom: 12,
  },
  item: {
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  jobTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
  },
  jobMeta: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  emailText: {
    fontSize: 13,
    color: '#334155',
  },
  emailLink: {
    color: '#1D4ED8',
    fontWeight: '600',
  },
});
