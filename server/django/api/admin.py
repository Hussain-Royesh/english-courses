from django.contrib import admin
from .models import Teacher, Course, TimetableEntry


@admin.register(Teacher)
class TeacherAdmin(admin.ModelAdmin):
    list_display = ("name", "subjects")
    search_fields = ("name", "subjects")


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ("title", "level", "schedule")
    list_filter = ("level",)
    search_fields = ("title", "desc")
    filter_horizontal = ("teachers",)


@admin.register(TimetableEntry)
class TimetableAdmin(admin.ModelAdmin):
    list_display = ("course", "day", "start_time", "end_time")
    list_filter = ("day",)
    search_fields = ("course__title",)
